import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:firsat_radari/main.dart';

void main() {
  testWidgets('FirsatRadariApp smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const FirsatRadariApp());
    expect(find.text('FırsatRadarı'), findsOneWidget);
  });

  testWidgets('Premium plans show prices and clarify purchase availability', (
    WidgetTester tester,
  ) async {
    tester.view.physicalSize = const Size(900, 2400);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    await tester.pumpWidget(const FirsatRadariApp());
    await tester.tap(find.text('Premium'));
    await tester.pumpAndSettle();

    expect(find.text('Premium Yıllık'), findsOneWidget);
    expect(find.text('₺499'), findsOneWidget);
    expect(find.text('₺1.499'), findsOneWidget);

    await tester.tap(find.text('Bu planı seç').first);
    await tester.pumpAndSettle();

    expect(
      find.textContaining('Yıllık Premium planı seçildi.'),
      findsOneWidget,
    );
  });
}
