import 'package:flutter/material.dart';
import 'screens/alerts_screen.dart';
import 'screens/home_screen.dart';
import 'screens/premium_screen.dart';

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
        scaffoldBackgroundColor: const Color(0xFFF1F5F9),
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
      const PremiumScreen(),
      ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: SwitchListTile(
              title: const Text(
                'Sadece Kart/Üyeliklerime Uygun Fırsatlar',
                style: TextStyle(fontWeight: FontWeight.w700, fontSize: 14),
              ),
              value: _onlyEligible,
              onChanged: (v) => setState(() => _onlyEligible = v),
            ),
          ),
          const SizedBox(height: 16),
          const Text(
            'Kredi Kartlarım',
            style: TextStyle(fontWeight: FontWeight.w800),
          ),
          const SizedBox(height: 8),
          Wrap(
            spacing: 8,
            runSpacing: 6,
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
          const SizedBox(height: 20),
          const Text(
            'Üyeliklerim',
            style: TextStyle(fontWeight: FontWeight.w800),
          ),
          const SizedBox(height: 8),
          Wrap(
            spacing: 8,
            runSpacing: 6,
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

    final scaffold = Scaffold(
      appBar: AppBar(
        elevation: 0,
        backgroundColor: Colors.white,
        surfaceTintColor: Colors.white,
        title: Row(
          children: [
            Container(
              padding: const EdgeInsets.all(6),
              decoration: BoxDecoration(
                color: const Color(0xFF059669),
                borderRadius: BorderRadius.circular(10),
              ),
              child: const Icon(
                Icons.bolt_rounded,
                color: Colors.white,
                size: 18,
              ),
            ),
            const SizedBox(width: 8),
            const Text(
              'FırsatRadarı',
              style: TextStyle(
                fontWeight: FontWeight.w900,
                fontSize: 18,
                color: Color(0xFF0F172A),
              ),
            ),
          ],
        ),
        actions: [
          IconButton(
            onPressed: () => setState(() => _tabIndex = 1),
            icon: const Icon(
              Icons.notifications_none_rounded,
              color: Color(0xFF0F172A),
            ),
            tooltip: 'Alarmlar',
          ),
        ],
      ),
      body: pages[_tabIndex],
      bottomNavigationBar: NavigationBar(
        backgroundColor: Colors.white,
        selectedIndex: _tabIndex,
        onDestinationSelected: (i) => setState(() => _tabIndex = i),
        destinations: const [
          NavigationDestination(
            icon: Icon(Icons.local_fire_department_outlined),
            selectedIcon: Icon(Icons.local_fire_department_rounded),
            label: 'Fırsatlar',
          ),
          NavigationDestination(
            icon: Icon(Icons.notifications_outlined),
            selectedIcon: Icon(Icons.notifications_rounded),
            label: 'Alarmlar',
          ),
          NavigationDestination(
            icon: Icon(Icons.workspace_premium_outlined),
            selectedIcon: Icon(Icons.workspace_premium_rounded),
            label: 'Premium',
          ),
          NavigationDestination(
            icon: Icon(Icons.credit_card_outlined),
            selectedIcon: Icon(Icons.credit_card_rounded),
            label: 'Bana Özel',
          ),
        ],
      ),
    );

    // Geniş masaüstü tarayıcıda mobil telefon çerçevesi içinde göster
    return LayoutBuilder(
      builder: (context, constraints) {
        if (constraints.maxWidth > 520) {
          return Container(
            color: const Color(0xFF0F172A),
            alignment: Alignment.center,
            padding: const EdgeInsets.symmetric(vertical: 16),
            child: Container(
              width: 420,
              clipBehavior: Clip.antiAlias,
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(32),
                border: Border.all(color: const Color(0xFF334155), width: 6),
                boxShadow: const [
                  BoxShadow(
                    color: Color(0x55000000),
                    blurRadius: 30,
                    offset: Offset(0, 12),
                  ),
                ],
              ),
              child: scaffold,
            ),
          );
        }
        return scaffold;
      },
    );
  }
}
