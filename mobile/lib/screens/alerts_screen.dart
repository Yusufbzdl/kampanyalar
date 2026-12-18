import 'package:flutter/material.dart';
import '../models/deal.dart';
import '../services/api_service.dart';

class AlertsScreen extends StatefulWidget {
  const AlertsScreen({super.key});

  @override
  State<AlertsScreen> createState() => _AlertsScreenState();
}

class _AlertsScreenState extends State<AlertsScreen> {
  final _keywordController = TextEditingController();
  final _priceController = TextEditingController();
  String _channel = 'push';
  List<UserAlertModel> _alerts = [];
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final list = await ApiService.fetchAlerts();
    if (mounted) {
      setState(() {
        _alerts = list;
        _loading = false;
      });
    }
  }

  Future<void> _addAlert() async {
    final kw = _keywordController.text.trim();
    if (kw.isEmpty) return;
    final maxPrice = double.tryParse(_priceController.text.trim());
    final created = await ApiService.createAlert(
      keyword: kw,
      maxPrice: maxPrice,
      channel: _channel,
    );
    if (created != null && mounted) {
      setState(() {
        _alerts = [created, ..._alerts];
        _keywordController.clear();
        _priceController.clear();
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'Yeni Ürün / Marka Alarmı',
                  style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: _keywordController,
                  decoration: const InputDecoration(
                    labelText: 'Anahtar Kelime (Örn: Dyson, Airfryer)',
                    border: OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 10),
                Row(
                  children: [
                    Expanded(
                      child: TextField(
                        controller: _priceController,
                        keyboardType: TextInputType.number,
                        decoration: const InputDecoration(
                          labelText: 'Maks. Fiyat (TL)',
                          border: OutlineInputBorder(),
                        ),
                      ),
                    ),
                    const SizedBox(width: 10),
                    DropdownButton<String>(
                      value: _channel,
                      items: const [
                        DropdownMenuItem(value: 'push', child: Text('Push')),
                        DropdownMenuItem(value: 'telegram', child: Text('Telegram')),
                        DropdownMenuItem(value: 'email', child: Text('E-posta')),
                      ],
                      onChanged: (v) => setState(() => _channel = v ?? 'push'),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                SizedBox(
                  width: double.infinity,
                  child: FilledButton(
                    onPressed: _addAlert,
                    child: const Text('Alarmı Aktifleştir'),
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 16),
        const Text(
          'Aktif Alarmlarım',
          style: TextStyle(fontSize: 15, fontWeight: FontWeight.bold),
        ),
        const SizedBox(height: 8),
        if (_loading)
          const Center(child: CircularProgressIndicator())
        else
          ..._alerts.map(
            (a) => Card(
              child: ListTile(
                leading: const Icon(Icons.notifications_active, color: Color(0xFF059669)),
                title: Text(a.keyword, style: const TextStyle(fontWeight: FontWeight.bold)),
                subtitle: Text(
                  '${a.maxPrice != null ? 'Maks ${a.maxPrice!.toStringAsFixed(0)} TL • ' : ''}${a.channel.toUpperCase()}',
                ),
                trailing: IconButton(
                  icon: const Icon(Icons.delete_outline),
                  onPressed: () async {
                    await ApiService.deleteAlert(a.id);
                    setState(() => _alerts.removeWhere((x) => x.id == a.id));
                  },
                ),
              ),
            ),
          ),
      ],
    );
  }
}
