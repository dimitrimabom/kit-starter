# Flutter

Structure simple, thème clair et sombre (suit le système), français et anglais (`lib/l10n/`).

Les dossiers de plateforme ne sont pas inclus, Flutter les génère :

```bash
flutter create .
flutter pub get
flutter run
```

`flutter create .` nomme le projet d'après le dossier ; si ce nom n'est pas un identifiant Dart
valide (tirets, majuscules), utiliser `flutter create --project-name flutter_starter .`.
Si vous changez `name` dans `pubspec.yaml`, adaptez l'import dans `test/widget_test.dart`.

Vérifié à la création du modèle (Windows) : `flutter analyze` et `flutter test`. Pas lancé sur un téléphone ou un émulateur.
