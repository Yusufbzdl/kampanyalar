import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:url_launcher/url_launcher.dart';
import '../models/deal.dart';
import '../services/api_service.dart';
import 'deal_detail_screen.dart';

class HomeScreen extends StatefulWidget {
  final List<String> selectedCards;
  final List<String> selectedMemberships;
  final bool onlyEligible;

  const HomeScreen({
    super.key,
    required this.selectedCards,
    required this.selectedMemberships,
    required this.onlyEligible,
  });

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  List<DealModel> _deals = [];
  List<StoreModel> _stores = [];
  List<CategoryModel> _categories = [];
  String _selectedCategory = 'all';
  String _query = '';
  bool _loading = true;
  bool _syncing = false;

  @override
  void initState() {
    super.initState();
    _loadData();
  }

  Future<void> _loadData() async {
    setState(() => _loading = true);
    final result = await ApiService.fetchDeals();
    if (mounted) {
      setState(() {
        _deals = result.deals;
        _stores = result.stores;
        _categories = result.categories;
        _loading = false;
      });
    }
  }

  Future<void> _syncLive() async {
    setState(() => _syncing = true);
    final count = await ApiService.syncLiveDeals();
    await _loadData();
    if (mounted) {
      setState(() => _syncing = false);
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('$count yeni fırsat internetten çekildi.')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final filtered = _deals.where((d) {
      if (d.status != 'active') return false;
      if (_selectedCategory != 'all' && d.categoryId != _selectedCategory) return false;
      if (_query.isNotEmpty &&
          !d.title.toLowerCase().contains(_query.toLowerCase()) &&
          !(d.couponCode ?? '').toLowerCase().contains(_query.toLowerCase())) {
        return false;
      }
      if (widget.onlyEligible) {
        final cardOk = d.requiredCards.isEmpty ||
            d.requiredCards.any(widget.selectedCards.contains);
        final memOk = d.requiredMemberships.isEmpty ||
            d.requiredMemberships.any(widget.selectedMemberships.contains);
        if (!cardOk || !memOk) return false;
      }
      return true;
    }).toList();

    return RefreshIndicator(
      onRefresh: _loadData,
      child: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
            child: Row(
              children: [
                Expanded(
                  child: TextField(
                    onChanged: (v) => setState(() => _query = v),
                    decoration: InputDecoration(
                      hintText: 'Ürün, mağaza veya kupon ara...',
                      prefixIcon: const Icon(Icons.search),
                      filled: true,
                      fillColor: Colors.white,
                      contentPadding: const EdgeInsets.symmetric(vertical: 0),
                      border: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(14),
                        borderSide: BorderSide(color: Colors.grey.shade300),
                      ),
                    ),
                  ),
                ),
                const SizedBox(width: 8),
                FilledButton.tonalIcon(
                  onPressed: _syncing ? null : _syncLive,
                  icon: Icon(_syncing ? Icons.sync : Icons.public, size: 18),
                  label: const Text('Canlı Çek'),
                ),
              ],
            ),
          ),
          SizedBox(
            height: 44,
            child: ListView(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.symmetric(horizontal: 16),
              children: [
                Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: ChoiceChip(
                    label: const Text('Tümü'),
                    selected: _selectedCategory == 'all',
                    onSelected: (_) => setState(() => _selectedCategory = 'all'),
                  ),
                ),
                ..._categories.map(
                  (c) => Padding(
                    padding: const EdgeInsets.only(right: 8),
                    child: ChoiceChip(
                      label: Text(c.name),
                      selected: _selectedCategory == c.id,
                      onSelected: (_) => setState(() => _selectedCategory = c.id),
                    ),
                  ),
                ),
              ],
            ),
          ),
          Expanded(
            child: _loading
                ? const Center(child: CircularProgressIndicator())
                : ListView.builder(
                    padding: const EdgeInsets.all(16),
                    itemCount: filtered.length,
                    itemBuilder: (context, idx) {
                      final deal = filtered[idx];
                      final store = _stores.where((s) => s.id == deal.storeId).firstOrNull;
                      return Card(
                        margin: const EdgeInsets.only(bottom: 12),
                        child: InkWell(
                          borderRadius: BorderRadius.circular(12),
                          onTap: () => Navigator.of(context).push(
                            MaterialPageRoute(
                              builder: (_) => DealDetailScreen(deal: deal, store: store),
                            ),
                          ),
                          child: Padding(
                            padding: const EdgeInsets.all(14),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Row(
                                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                  children: [
                                    Text(
                                      store?.name ?? 'Mağaza',
                                      style: const TextStyle(
                                        fontWeight: FontWeight.bold,
                                        fontSize: 12,
                                        color: Color(0xFF475569),
                                      ),
                                    ),
                                    Container(
                                      padding: const EdgeInsets.symmetric(
                                        horizontal: 8,
                                        vertical: 3,
                                      ),
                                      decoration: BoxDecoration(
                                        color: const Color(0xFF059669),
                                        borderRadius: BorderRadius.circular(20),
                                      ),
                                      child: Text(
                                        deal.discountValue,
                                        style: const TextStyle(
                                          color: Colors.white,
                                          fontSize: 11,
                                          fontWeight: FontWeight.bold,
                                        ),
                                      ),
                                    ),
                                  ],
                                ),
                                const SizedBox(height: 6),
                                Text(
                                  deal.title,
                                  style: const TextStyle(
                                    fontWeight: FontWeight.bold,
                                    fontSize: 15,
                                  ),
                                ),
                                const SizedBox(height: 6),
                                Text(
                                  deal.conditionsSummary,
                                  style: const TextStyle(fontSize: 12, color: Color(0xFF64748B)),
                                ),
                                const SizedBox(height: 10),
                                Row(
                                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                  children: [
                                    Text(
                                      deal.salePrice != null
                                          ? '${deal.salePrice!.toStringAsFixed(0)} TL'
                                          : 'Doğrulanmış Fırsat',
                                      style: const TextStyle(
                                        fontWeight: FontWeight.w900,
                                        fontSize: 16,
                                      ),
                                    ),
                                    FilledButton(
                                      onPressed: () async {
                                        if (deal.couponCode != null) {
                                          await Clipboard.setData(
                                            ClipboardData(text: deal.couponCode!),
                                          );
                                        }
                                        await ApiService.trackClick(deal.id);
                                        final uri = Uri.tryParse(deal.affiliateUrl);
                                        if (uri != null) {
                                          await launchUrl(
                                            uri,
                                            mode: LaunchMode.externalApplication,
                                          );
                                        }
                                      },
                                      child: Text(
                                        deal.couponCode != null
                                            ? '${deal.couponCode} • Git'
                                            : 'Fırsata Git',
                                      ),
                                    ),
                                  ],
                                ),
                              ],
                            ),
                          ),
                        ),
                      );
                    },
                  ),
          ),
        ],
      ),
    );
  }
}
