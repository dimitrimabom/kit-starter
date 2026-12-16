import 'package:flutter/material.dart';
import 'package:flutter_starter/main.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  for (final entry in {'fr': 'Bienvenue', 'en': 'Welcome'}.entries) {
    testWidgets('affiche le texte en ${entry.key}', (tester) async {
      await tester.pumpWidget(App(locale: Locale(entry.key)));
      await tester.pumpAndSettle();
      expect(find.text(entry.value), findsOneWidget);
    });
  }
}
