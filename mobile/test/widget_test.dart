import 'package:flutter_test/flutter_test.dart';
import 'package:firsat_radari/main.dart';

void main() {
  testWidgets('FirsatRadariApp smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const FirsatRadariApp());
    expect(find.text('FırsatRadarı'), findsOneWidget);
  });
}
