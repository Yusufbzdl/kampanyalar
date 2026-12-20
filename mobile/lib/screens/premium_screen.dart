import 'package:flutter/material.dart';

class PremiumScreen extends StatefulWidget {
  const PremiumScreen({super.key});

  @override
  State<PremiumScreen> createState() => _PremiumScreenState();
}

class _PremiumScreenState extends State<PremiumScreen> {
  String? _selectedPlan;

  void _selectPlan(String plan) {
    setState(() => _selectedPlan = plan);
  }

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.fromLTRB(16, 16, 16, 28),
      children: [
        Container(
          padding: const EdgeInsets.all(22),
          decoration: BoxDecoration(
            gradient: const LinearGradient(
              colors: [Color(0xFF0F172A), Color(0xFF78350F)],
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
            ),
            borderRadius: BorderRadius.circular(24),
          ),
          child: const Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Icon(
                    Icons.workspace_premium_rounded,
                    color: Color(0xFFFCD34D),
                    size: 20,
                  ),
                  SizedBox(width: 8),
                  Text(
                    'FırsatRadarı Premium',
                    style: TextStyle(
                      color: Color(0xFFFDE68A),
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                ],
              ),
              SizedBox(height: 14),
              Text(
                'İyi fırsatları kaçırma.',
                style: TextStyle(
                  color: Colors.white,
                  fontSize: 24,
                  fontWeight: FontWeight.w900,
                ),
              ),
              SizedBox(height: 6),
              Text(
                'Fiyatları takip et, sana uyan fırsatlardan zamanında haberdar ol.',
                style: TextStyle(color: Color(0xFFCBD5E1), height: 1.45),
              ),
            ],
          ),
        ),
        const SizedBox(height: 18),
        _PlanCard(
          title: 'Premium Yıllık',
          subtitle: 'Yıl boyunca tüm Premium avantajları',
          price: '₺499',
          billing: '/ yıl',
          caption: 'Aylık yaklaşık ₺41,58',
          icon: Icons.workspace_premium_rounded,
          highlighted: true,
          features: const [
            'Sınırsız anahtar kelime alarmı',
            'Fiyat düşüşü bildirimleri',
            'Genişletilmiş fiyat geçmişi',
            'Reklamsız fırsat akışı',
          ],
          onSelect: () => _selectPlan('Yıllık Premium'),
        ),
        const SizedBox(height: 14),
        _PlanCard(
          title: 'Premium Ömür Boyu',
          subtitle: 'Bir kez öde, süresiz kullan',
          price: '₺1.499',
          billing: '/ tek sefer',
          caption: 'Yenileme ücreti yok',
          icon: Icons.all_inclusive_rounded,
          features: const [
            'Yıllık plandaki tüm özellikler',
            'Tek seferlik ödeme',
            'Üyelik süresi sınırı olmadan erişim',
          ],
          onSelect: () => _selectPlan('Ömür boyu Premium'),
        ),
        const SizedBox(height: 14),
        _PlanCard(
          title: 'Ücretsiz',
          subtitle: 'Fırsatları keşfetmeye devam et',
          price: '₺0',
          billing: '/ her zaman',
          icon: Icons.local_offer_outlined,
          features: const [
            'Doğrulanmış fırsatlara erişim',
            '3 anahtar kelime alarmı',
            '6 aya kadar fiyat geçmişi',
          ],
          onSelect: () => _selectPlan('Ücretsiz'),
        ),
        if (_selectedPlan != null) ...[
          const SizedBox(height: 14),
          Container(
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(
              color: const Color(0xFFEFF6FF),
              border: Border.all(color: const Color(0xFFBFDBFE)),
              borderRadius: BorderRadius.circular(16),
            ),
            child: Text(
              _selectedPlan == 'Ücretsiz'
                  ? 'Ücretsiz plan seçildi. Premium satın alma veya üyelik başlatılmadı.'
                  : '$_selectedPlan planı seçildi. Ödeme altyapısı henüz aktif değil; satın alma veya üyelik başlatılmadı.',
              style: const TextStyle(
                color: Color(0xFF1E3A8A),
                fontSize: 12,
                height: 1.5,
                fontWeight: FontWeight.w600,
              ),
            ),
          ),
        ],
        const SizedBox(height: 14),
        Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: const Color(0xFFFFFBEB),
            border: Border.all(color: const Color(0xFFFDE68A)),
            borderRadius: BorderRadius.circular(16),
          ),
          child: const Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Icon(
                Icons.info_outline_rounded,
                color: Color(0xFF92400E),
                size: 18,
              ),
              SizedBox(width: 10),
              Expanded(
                child: Text(
                  'Gösterilen fiyatlar planlanan başlangıç fiyatlarıdır. Ödeme altyapısı henüz aktif değil; plan seçimi satın alma başlatmaz.',
                  style: TextStyle(
                    color: Color(0xFF78350F),
                    fontSize: 12,
                    height: 1.5,
                  ),
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }
}

class _PlanCard extends StatelessWidget {
  final String title;
  final String subtitle;
  final String price;
  final String billing;
  final String? caption;
  final IconData icon;
  final bool highlighted;
  final List<String> features;
  final VoidCallback onSelect;

  const _PlanCard({
    required this.title,
    required this.subtitle,
    required this.price,
    required this.billing,
    required this.icon,
    required this.features,
    required this.onSelect,
    this.caption,
    this.highlighted = false,
  });

  @override
  Widget build(BuildContext context) {
    final borderColor = highlighted
        ? const Color(0xFFF59E0B)
        : const Color(0xFFE2E8F0);

    return Card(
      elevation: highlighted ? 2 : 0,
      color: Colors.white,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(22),
        side: BorderSide(color: borderColor, width: highlighted ? 2 : 1),
      ),
      child: Padding(
        padding: const EdgeInsets.all(18),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Icon(
                  icon,
                  color: highlighted
                      ? const Color(0xFFD97706)
                      : const Color(0xFF475569),
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    title,
                    style: const TextStyle(
                      fontSize: 17,
                      fontWeight: FontWeight.w900,
                    ),
                  ),
                ),
                if (highlighted)
                  Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 8,
                      vertical: 5,
                    ),
                    decoration: BoxDecoration(
                      color: const Color(0xFFFEF3C7),
                      borderRadius: BorderRadius.circular(20),
                    ),
                    child: const Text(
                      'POPÜLER',
                      style: TextStyle(
                        color: Color(0xFF92400E),
                        fontSize: 9,
                        fontWeight: FontWeight.w900,
                      ),
                    ),
                  ),
              ],
            ),
            const SizedBox(height: 4),
            Text(
              subtitle,
              style: const TextStyle(color: Color(0xFF64748B), fontSize: 12),
            ),
            const SizedBox(height: 18),
            Wrap(
              crossAxisAlignment: WrapCrossAlignment.end,
              spacing: 5,
              children: [
                Text(
                  price,
                  style: const TextStyle(
                    fontSize: 34,
                    height: 1,
                    fontWeight: FontWeight.w900,
                  ),
                ),
                Padding(
                  padding: const EdgeInsets.only(bottom: 3),
                  child: Text(
                    billing,
                    style: const TextStyle(
                      color: Color(0xFF64748B),
                      fontSize: 12,
                    ),
                  ),
                ),
              ],
            ),
            if (caption != null) ...[
              const SizedBox(height: 6),
              Text(
                caption!,
                style: const TextStyle(
                  color: Color(0xFF047857),
                  fontSize: 11,
                  fontWeight: FontWeight.w700,
                ),
              ),
            ],
            const SizedBox(height: 16),
            ...features.map(
              (feature) => Padding(
                padding: const EdgeInsets.only(bottom: 9),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Icon(
                      Icons.check_circle_rounded,
                      size: 17,
                      color: Color(0xFF059669),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Text(
                        feature,
                        style: const TextStyle(
                          fontSize: 13,
                          color: Color(0xFF334155),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 8),
            SizedBox(
              width: double.infinity,
              child: highlighted
                  ? FilledButton(
                      onPressed: onSelect,
                      style: FilledButton.styleFrom(
                        backgroundColor: const Color(0xFFF59E0B),
                        foregroundColor: const Color(0xFF422006),
                        padding: const EdgeInsets.symmetric(vertical: 13),
                      ),
                      child: const Text(
                        'Bu planı seç',
                        style: TextStyle(fontWeight: FontWeight.w800),
                      ),
                    )
                  : OutlinedButton(
                      onPressed: onSelect,
                      style: OutlinedButton.styleFrom(
                        padding: const EdgeInsets.symmetric(vertical: 13),
                        side: const BorderSide(color: Color(0xFFCBD5E1)),
                      ),
                      child: const Text(
                        'Bu planı seç',
                        style: TextStyle(fontWeight: FontWeight.w700),
                      ),
                    ),
            ),
          ],
        ),
      ),
    );
  }
}
