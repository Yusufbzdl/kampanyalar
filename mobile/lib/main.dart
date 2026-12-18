import 'package:flutter/material.dart';
import 'screens/alerts_screen.dart';
import 'screens/home_screen.dart';

void main() {
  runApp(const FirsatRadariApp());
}

class FirsatRadariApp extends StatelessWidget {
  const FirsatRadariApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'FırsatRadarı',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorSchemeSeed: const Color(0xFF059669),
        useMaterial3: true,
        scaffoldBackgroundColor: const Color(0xFFF8FAFC),
      ),
      home: const MainShell(),
    );
  }
}

class MainShell extends StatefulWidget {
  const MainShell({super.key});

  @override
  State<MainShell> createState() => _MainShellState();
}

class _MainShellState extends State<MainShell> {
  int _tabIndex = 0;
  final List<String> _myCards = [];
  final List<String> _myMemberships = [];
  bool _onlyEligible = false;

  static const _cards = [
    'Garanti Bonus',
    'Yapı Kredi World',
    'İş Bankası Maximum',
    'Akbank Axess',
  ];

  static const _memberships = [
    'Amazon Prime',
    'Hepsiburada Premium',
    'Trendyol Plus',
    'Getir+',
  ];

  @override
  Widget build(BuildContext context) {
    final pages = [
      HomeScreen(
        selectedCards: _myCards,
        selectedMemberships: _myMemberships,
        onlyEligible: _onlyEligible,
      ),
      const AlertsScreen(),
      ListView(
        padding: const EdgeInsets.all(16),
        children: [
          SwitchListTile(
            title: const Text('Sadece Kart/Üyeliklerime Uygun Fırsatlar'),
            value: _onlyEligible,
            onChanged: (v) => setState(() => _onlyEligible = v),
          ),
          const Divider(),
          const Text('Kredi Kartlarım', style: TextStyle(fontWeight: FontWeight.bold)),
          Wrap(
            spacing: 8,
            children: _cards.map((c) {
              final active = _myCards.contains(c);
              return FilterChip(
                label: Text(c),
                selected: active,
                onSelected: (sel) => setState(() {
                  sel ? _myCards.add(c) : _myCards.remove(c);
                }),
              );
            }).toList(),
          ),
          const SizedBox(height: 16),
          const Text('Üyeliklerim', style: TextStyle(fontWeight: FontWeight.bold)),
          Wrap(
            spacing: 8,
            children: _memberships.map((m) {
              final active = _myMemberships.contains(m);
              return FilterChip(
                label: Text(m),
                selected: active,
                onSelected: (sel) => setState(() {
                  sel ? _myMemberships.add(m) : _myMemberships.remove(m);
                }),
              );
            }).toList(),
          ),
        ],
      ),
    ];

    return Scaffold(
      appBar: AppBar(
        title: const Text(
          'FırsatRadarı',
          style: TextStyle(fontWeight: FontWeight.w800),
        ),
        backgroundColor: Colors.white,
      ),
      body: pages[_tabIndex],
      bottomNavigationBar: NavigationBar(
        selectedIndex: _tabIndex,
        onDestinationSelected: (i) => setState(() => _tabIndex = i),
        destinations: const [
          NavigationDestination(icon: Icon(Icons.local_fire_department), label: 'Fırsatlar'),
          NavigationDestination(icon: Icon(Icons.notifications), label: 'Alarmlar'),
          NavigationDestination(icon: Icon(Icons.credit_card), label: 'Bana Özel'),
        ],
      ),
    );
  }
}
