import 'package:flutter/material.dart';

const _seed = Colors.indigo;

final lightTheme = ThemeData(
  colorScheme: ColorScheme.fromSeed(seedColor: _seed),
);

final darkTheme = ThemeData(
  colorScheme: ColorScheme.fromSeed(
    seedColor: _seed,
    brightness: Brightness.dark,
  ),
);
