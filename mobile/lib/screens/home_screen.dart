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
  String _selectedType = 'all';
  String _sortBy = 'score';
  bool _onlyWithCoupon = false;
  String _query = '';
  bool _loading = true;
  bool _syncing = false;

  static const Map<String, IconData> _catIcons = {
    'teknoloji': Icons.devices_rounded,
    'giyim': Icons.checkroom_rounded,
    'ev-esya': Icons.chair_rounded,
    'yemek': Icons.restaurant_rounded,
    'market': Icons.shopping_basket_rounded,
    'seyahat': Icons.flight_takeoff_rounded,
    'oyun': Icons.sports_esports_rounded,
    'finans': Icons.account_balance_rounded,
  };

  static const Map<String, Color> _catColors = {
    'teknoloji': Color(0xFF0284C7),
    'giyim': Color(0xFFDB2777),
    'ev-esya': Color(0xFF0D9488),
    'yemek': Color(0xFFEA580C),
    'market': Color(0xFF65A30D),
    'seyahat': Color(0xFF0891B2),
    'oyun': Color(0xFF7C3AED),
    'finans': Color(0xFF4F46E5),
  };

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
        SnackBar(
          behavior: SnackBarBehavior.floating,
          content: Text(
            count > 0
                ? '$count yeni fırsat internetten çekildi!'
                : 'Tüm fırsatlar güncel.',
          ),
        ),
      );
    }
  }

  void _openFilterSheet() {
    showModalBottomSheet<void>(
      context: context,
      showDragHandle: true,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) {
        return StatefulBuilder(
          builder: (ctx, setModalState) {
            return Padding(
              padding: const EdgeInsets.fromLTRB(20, 4, 20, 24),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text(
                    'Fırsatları Filtrele & Sırala',
                    style: TextStyle(fontSize: 17, fontWeight: FontWeight.w800),
                  ),
                  const SizedBox(height: 14),
                  const Text(
                    'Fırsat Türü',
                    style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: Color(0xFF64748B)),
                  ),
                  const SizedBox(height: 8),
                  Wrap(
                    spacing: 8,
                    children: [
                      ('all', 'Tümü'),
                      ('coupon', 'Kupon Kodu'),
                      ('price_drop', 'Fiyat Düşüşü'),
                      ('campaign', 'Banka / Kampanya'),
                    ].map((item) {
                      final active = _selectedType == item.$1;
                      return ChoiceChip(
                        label: Text(item.$2),
                        selected: active,
                        onSelected: (_) {
                          setModalState(() => _selectedType = item.$1);
                          setState(() => _selectedType = item.$1);
                        },
                      );
                    }).toList(),
                  ),
                  const SizedBox(height: 14),
                  const Text(
                    'Sıralama',
                    style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: Color(0xFF64748B)),
                  ),
                  const SizedBox(height: 8),
                  Wrap(
                    spacing: 8,
                    children: [
                      ('score', 'En Yüksek Güven'),
                      ('price_asc', 'En Düşük Fiyat'),
                    ].map((item) {
                      final active = _sortBy == item.$1;
                      return ChoiceChip(
                        label: Text(item.$2),
                        selected: active,
                        onSelected: (_) {
                          setModalState(() => _sortBy = item.$1);
                          setState(() => _sortBy = item.$1);
                        },
                      );
                    }).toList(),
                  ),
                  const SizedBox(height: 10),
                  SwitchListTile(
                    contentPadding: EdgeInsets.zero,
                    title: const Text('Sadece Kupon Kodlu Fırsatlar', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w600)),
                    value: _onlyWithCoupon,
                    onChanged: (v) {
                      setModalState(() => _onlyWithCoupon = v);
                      setState(() => _onlyWithCoupon = v);
                    },
                  ),
                  const SizedBox(height: 8),
                  SizedBox(
                    width: double.infinity,
                    child: FilledButton(
                      onPressed: () => Navigator.pop(ctx),
                      child: const Text('Sonuçları Göster'),
                    ),
                  ),
                ],
              ),
            );
          },
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    final activeDeals = _deals.where((d) => d.status == 'active').toList();

    final Map<String, int> catCounts = {};
    for (final d in activeDeals) {
      catCounts[d.categoryId] = (catCounts[d.categoryId] ?? 0) + 1;
    }

    final filtered = activeDeals.where((d) {
      if (_selectedCategory != 'all' && d.categoryId != _selectedCategory) return false;
      if (_selectedType != 'all' && d.type != _selectedType) return false;
      if (_onlyWithCoupon && (d.couponCode == null || d.couponCode!.isEmpty)) return false;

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

    filtered.sort((a, b) {
      if (_sortBy == 'price_asc') {
        return (a.salePrice ?? 999999).compareTo(b.salePrice ?? 999999);
      }
      return b.successScore.compareTo(a.successScore);
    });

    return RefreshIndicator(
      onRefresh: _loadData,
      child: CustomScrollView(
        slivers: [
          // Mobil Hero Banner
          SliverToBoxAdapter(
            child: Container(
              margin: const EdgeInsets.fromLTRB(14, 12, 14, 10),
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                gradient: const LinearGradient(
                  colors: [Color(0xFF0F172A), Color(0xFF064E3B)],
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                ),
                borderRadius: BorderRadius.circular(20),
                boxShadow: const [
                  BoxShadow(
                    color: Color(0x22000000),
                    blurRadius: 12,
                    offset: Offset(0, 4),
                  ),
                ],
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Flexible(
                        child: Container(
                          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                          decoration: BoxDecoration(
                            color: Colors.white.withValues(alpha: 0.14),
                            borderRadius: BorderRadius.circular(20),
                          ),
                          child: const Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              Icon(Icons.bolt_rounded, color: Color(0xFF34D399), size: 14),
                              SizedBox(width: 4),
                              Flexible(
                                child: Text(
                                  'Canlı Fırsat Akışı',
                                  overflow: TextOverflow.ellipsis,
                                  style: TextStyle(
                                    color: Color(0xFF6EE7B7),
                                    fontSize: 11,
                                    fontWeight: FontWeight.w700,
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ),
                      ),
                      const SizedBox(width: 8),
                      InkWell(
                        onTap: _syncing ? null : _syncLive,
                        borderRadius: BorderRadius.circular(12),
                        child: Container(
                          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                          decoration: BoxDecoration(
                            color: const Color(0xFF10B981),
                            borderRadius: BorderRadius.circular(12),
                          ),
                          child: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              Icon(
                                _syncing ? Icons.sync_rounded : Icons.public_rounded,
                                size: 14,
                                color: const Color(0xFF022C22),
                              ),
                              const SizedBox(width: 4),
                              Text(
                                _syncing ? 'Çekiliyor...' : 'Canlı Çek',
                                style: const TextStyle(
                                  fontSize: 11,
                                  fontWeight: FontWeight.w800,
                                  color: Color(0xFF022C22),
                                ),
                              ),
                            ],
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  TextField(
                    onChanged: (v) => setState(() => _query = v),
                    style: const TextStyle(color: Colors.white, fontSize: 13),
                    decoration: InputDecoration(
                      hintText: 'Ürün, mağaza veya kupon ara...',
                      hintStyle: const TextStyle(color: Color(0xFF94A3B8), fontSize: 13),
                      prefixIcon: const Icon(Icons.search_rounded, color: Color(0xFF94A3B8), size: 20),
                      suffixIcon: IconButton(
                        onPressed: _openFilterSheet,
                        icon: const Icon(Icons.tune_rounded, color: Color(0xFF34D399), size: 20),
                        tooltip: 'Filtrele',
                      ),
                      filled: true,
                      fillColor: Colors.white.withValues(alpha: 0.1),
                      contentPadding: const EdgeInsets.symmetric(vertical: 10),
                      border: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(14),
                        borderSide: BorderSide.none,
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),

          // Kategoriler (Yatay Mobil Kart Şeridi)
          SliverToBoxAdapter(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Padding(
                  padding: EdgeInsets.fromLTRB(16, 4, 16, 8),
                  child: Text(
                    'Kategoriler',
                    style: TextStyle(
                      fontSize: 14,
                      fontWeight: FontWeight.w800,
                      color: Color(0xFF0F172A),
                    ),
                  ),
                ),
                SizedBox(
                  height: 92,
                  child: ListView(
                    scrollDirection: Axis.horizontal,
                    padding: const EdgeInsets.symmetric(horizontal: 14),
                    children: [
                      _CategoryTile(
                        label: 'Tümü',
                        count: activeDeals.length,
                        icon: Icons.grid_view_rounded,
                        color: const Color(0xFF0F172A),
                        selected: _selectedCategory == 'all',
                        onTap: () => setState(() => _selectedCategory = 'all'),
                      ),
                      ..._categories.map(
                        (c) => _CategoryTile(
                          label: c.name,
                          count: catCounts[c.id] ?? 0,
                          icon: _catIcons[c.id] ?? Icons.local_offer_rounded,
                          color: _catColors[c.id] ?? const Color(0xFF059669),
                          selected: _selectedCategory == c.id,
                          onTap: () => setState(() => _selectedCategory = c.id),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),

          // Sonuç Özeti & Filtre Butonu
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.fromLTRB(16, 10, 16, 6),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Expanded(
                    child: Text(
                      '${filtered.length} aktif fırsat',
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.w700,
                        color: Color(0xFF64748B),
                      ),
                    ),
                  ),
                  TextButton.icon(
                    onPressed: _openFilterSheet,
                    icon: const Icon(Icons.filter_list_rounded, size: 16),
                    label: const Text('Sırala & Filtrele', style: TextStyle(fontSize: 12)),
                  ),
                ],
              ),
            ),
          ),

          // Fırsat Kartları Listesi
          if (_loading)
            const SliverFillRemaining(
              child: Center(child: CircularProgressIndicator()),
            )
          else if (filtered.isEmpty)
            SliverFillRemaining(
              child: Center(
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    const Icon(Icons.search_off_rounded, size: 42, color: Color(0xFF94A3B8)),
                    const SizedBox(height: 8),
                    const Text('Bu filtrede aktif fırsat bulunamadı.'),
                    const SizedBox(height: 10),
                    FilledButton.tonal(
                      onPressed: () => setState(() {
                        _selectedCategory = 'all';
                        _selectedType = 'all';
                        _onlyWithCoupon = false;
                        _query = '';
                      }),
                      child: const Text('Filtreleri Temizle'),
                    ),
                  ],
                ),
              ),
            )
          else
            SliverPadding(
              padding: const EdgeInsets.fromLTRB(14, 2, 14, 20),
              sliver: SliverList.builder(
                itemCount: filtered.length,
                itemBuilder: (context, idx) {
                  final deal = filtered[idx];
                  final store = _stores.where((s) => s.id == deal.storeId).firstOrNull;
                  final catColor = _catColors[deal.categoryId] ?? const Color(0xFF059669);
                  final catName = _categories.where((c) => c.id == deal.categoryId).firstOrNull?.name ?? deal.categoryId;

                  return Container(
                    margin: const EdgeInsets.only(bottom: 12),
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(18),
                      border: Border.all(color: const Color(0xFFE2E8F0)),
                      boxShadow: const [
                        BoxShadow(
                          color: Color(0x0A000000),
                          blurRadius: 8,
                          offset: Offset(0, 2),
                        ),
                      ],
                    ),
                    child: InkWell(
                      borderRadius: BorderRadius.circular(18),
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
                            // Üst Satır: Mağaza Avatar + Kategori + İndirim
                            Row(
                              children: [
                                CircleAvatar(
                                  radius: 14,
                                  backgroundColor: const Color(0xFF0F172A),
                                  child: Text(
                                    (store?.logoText ?? 'FR').substring(0, 2),
                                    style: const TextStyle(
                                      color: Colors.white,
                                      fontSize: 10,
                                      fontWeight: FontWeight.w900,
                                    ),
                                  ),
                                ),
                                const SizedBox(width: 8),
                                Expanded(
                                  child: Column(
                                    crossAxisAlignment: CrossAxisAlignment.start,
                                    children: [
                                      Text(
                                        store?.name ?? 'Mağaza',
                                        style: const TextStyle(
                                          fontWeight: FontWeight.w700,
                                          fontSize: 12,
                                          color: Color(0xFF0F172A),
                                        ),
                                      ),
                                      Text(
                                        catName,
                                        style: TextStyle(
                                          fontSize: 10,
                                          fontWeight: FontWeight.w700,
                                          color: catColor,
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                                Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 4),
                                  decoration: BoxDecoration(
                                    color: const Color(0xFF059669),
                                    borderRadius: BorderRadius.circular(20),
                                  ),
                                  child: Text(
                                    deal.discountValue,
                                    style: const TextStyle(
                                      color: Colors.white,
                                      fontSize: 11,
                                      fontWeight: FontWeight.w800,
                                    ),
                                  ),
                                ),
                              ],
                            ),
                            const SizedBox(height: 10),
                            Text(
                              deal.title,
                              style: const TextStyle(
                                fontWeight: FontWeight.w700,
                                fontSize: 14,
                                height: 1.3,
                                color: Color(0xFF0F172A),
                              ),
                            ),
                            const SizedBox(height: 8),
                            Container(
                              width: double.infinity,
                              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 7),
                              decoration: BoxDecoration(
                                color: const Color(0xFFF8FAFC),
                                borderRadius: BorderRadius.circular(10),
                              ),
                              child: Text(
                                deal.conditionsSummary,
                                style: const TextStyle(fontSize: 11, color: Color(0xFF475569)),
                              ),
                            ),
                            const SizedBox(height: 10),
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    if (deal.salePrice != null)
                                      Text(
                                        '${deal.salePrice!.toStringAsFixed(0)} TL',
                                        style: const TextStyle(
                                          fontWeight: FontWeight.w900,
                                          fontSize: 17,
                                          color: Color(0xFF047857),
                                        ),
                                      )
                                    else
                                      const Text(
                                        'Doğrulanmış Kampanya',
                                        style: TextStyle(
                                          fontWeight: FontWeight.w700,
                                          fontSize: 12,
                                          color: Color(0xFF475569),
                                        ),
                                      ),
                                    Text(
                                      '%${deal.successScore} Güven Skoru',
                                      style: const TextStyle(
                                        fontSize: 10,
                                        fontWeight: FontWeight.w600,
                                        color: Color(0xFF059669),
                                      ),
                                    ),
                                  ],
                                ),
                                FilledButton.icon(
                                  style: FilledButton.styleFrom(
                                    backgroundColor: const Color(0xFF059669),
                                    padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                                    shape: RoundedRectangleBorder(
                                      borderRadius: BorderRadius.circular(12),
                                    ),
                                  ),
                                  onPressed: () async {
                                    if (deal.couponCode != null) {
                                      await Clipboard.setData(
                                        ClipboardData(text: deal.couponCode!),
                                      );
                                      if (context.mounted) {
                                        ScaffoldMessenger.of(context).showSnackBar(
                                          SnackBar(
                                            behavior: SnackBarBehavior.floating,
                                            content: Text('Kod kopyalandı: ${deal.couponCode}'),
                                          ),
                                        );
                                      }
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
                                  icon: Icon(
                                    deal.couponCode != null
                                        ? Icons.copy_rounded
                                        : Icons.open_in_new_rounded,
                                    size: 15,
                                  ),
                                  label: Text(
                                    deal.couponCode != null
                                        ? '${deal.couponCode} • Git'
                                        : 'Fırsata Git',
                                    style: const TextStyle(
                                      fontSize: 12,
                                      fontWeight: FontWeight.w800,
                                    ),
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

class _CategoryTile extends StatelessWidget {
  final String label;
  final int count;
  final IconData icon;
  final Color color;
  final bool selected;
  final VoidCallback onTap;

  const _CategoryTile({
    required this.label,
    required this.count,
    required this.icon,
    required this.color,
    required this.selected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        width: 88,
        margin: const EdgeInsets.only(right: 8),
        padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 6),
        decoration: BoxDecoration(
          color: selected ? color : Colors.white,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(
            color: selected ? color : const Color(0xFFE2E8F0),
          ),
        ),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(
              icon,
              size: 20,
              color: selected ? Colors.white : color,
            ),
            const SizedBox(height: 5),
            Text(
              label,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              textAlign: TextAlign.center,
              style: TextStyle(
                fontSize: 10.5,
                fontWeight: FontWeight.w700,
                color: selected ? Colors.white : const Color(0xFF0F172A),
              ),
            ),
            Text(
              '$count fırsat',
              style: TextStyle(
                fontSize: 9.5,
                color: selected ? Colors.white70 : const Color(0xFF64748B),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
