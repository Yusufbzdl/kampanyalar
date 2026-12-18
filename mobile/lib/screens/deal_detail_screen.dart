import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:url_launcher/url_launcher.dart';
import '../models/deal.dart';
import '../services/api_service.dart';

class DealDetailScreen extends StatefulWidget {
  final DealModel deal;
  final StoreModel? store;

  const DealDetailScreen({super.key, required this.deal, this.store});

  @override
  State<DealDetailScreen> createState() => _DealDetailScreenState();
}

class _DealDetailScreenState extends State<DealDetailScreen> {
  late DealModel _deal;
  bool _voting = false;

  @override
  void initState() {
    super.initState();
    _deal = widget.deal;
  }

  Future<void> _copyAndOpen() async {
    if (_deal.couponCode != null) {
      await Clipboard.setData(ClipboardData(text: _deal.couponCode!));
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Kupon kopyalandı: ${_deal.couponCode}')),
        );
      }
    }
    await ApiService.trackClick(_deal.id);
    final uri = Uri.tryParse(_deal.affiliateUrl);
    if (uri != null) {
      await launchUrl(uri, mode: LaunchMode.externalApplication);
    }
  }

  Future<void> _vote(String type) async {
    setState(() => _voting = true);
    final updated = await ApiService.voteDeal(_deal.id, type);
    if (mounted) {
      setState(() {
        if (updated != null) _deal = updated;
        _voting = false;
      });
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Oyunuz kaydedildi, Başarı Skoru güncellendi.')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(widget.store?.name ?? 'Fırsat Detayı'),
      ),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          if (_deal.fakeDiscountWarning != null)
            Container(
              margin: const EdgeInsets.only(bottom: 12),
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: Colors.red.shade50,
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: Colors.red.shade200),
              ),
              child: Text(
                _deal.fakeDiscountWarning!,
                style: TextStyle(color: Colors.red.shade800, fontSize: 12, fontWeight: FontWeight.w600),
              ),
            ),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Chip(
                    label: Text(_deal.discountValue),
                    backgroundColor: const Color(0xFFD1FAE5),
                  ),
                  const SizedBox(height: 8),
                  Text(
                    _deal.title,
                    style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 12),
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: const Color(0xFFF8FAFC),
                      borderRadius: BorderRadius.circular(10),
                    ),
                    child: Text(
                      'AI Koşul Özeti: ${_deal.conditionsSummary}',
                      style: const TextStyle(fontSize: 13),
                    ),
                  ),
                  if (_deal.salePrice != null) ...[
                    const SizedBox(height: 14),
                    Row(
                      children: [
                        Text(
                          '${_deal.salePrice!.toStringAsFixed(0)} TL',
                          style: const TextStyle(
                            fontSize: 24,
                            fontWeight: FontWeight.w900,
                            color: Color(0xFF047857),
                          ),
                        ),
                        if (_deal.originalPrice != null) ...[
                          const SizedBox(width: 10),
                          Text(
                            '${_deal.originalPrice!.toStringAsFixed(0)} TL',
                            style: const TextStyle(
                              decoration: TextDecoration.lineThrough,
                              color: Colors.grey,
                            ),
                          ),
                        ],
                      ],
                    ),
                  ],
                  const SizedBox(height: 16),
                  SizedBox(
                    width: double.infinity,
                    child: FilledButton.icon(
                      onPressed: _copyAndOpen,
                      icon: Icon(_deal.couponCode != null ? Icons.copy : Icons.open_in_new),
                      label: Text(
                        _deal.couponCode != null
                            ? '${_deal.couponCode} — Kopyala & Git'
                            : 'Mağazadaki Fırsata Git',
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 14),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      const Text(
                        'Güven & Oylama Sistemi',
                        style: TextStyle(fontWeight: FontWeight.bold, fontSize: 15),
                      ),
                      Text(
                        '%${_deal.successScore} Başarı',
                        style: const TextStyle(
                          fontWeight: FontWeight.w900,
                          color: Color(0xFF059669),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 8),
                  LinearProgressIndicator(value: _deal.successScore / 100),
                  const SizedBox(height: 12),
                  Row(
                    children: [
                      Expanded(
                        child: OutlinedButton(
                          onPressed: _voting ? null : () => _vote('working'),
                          child: Text('Çalıştı (${_deal.workingVotes})'),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: OutlinedButton(
                          onPressed: _voting ? null : () => _vote('not_working'),
                          child: Text('Çalışmadı (${_deal.failedVotes})'),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
