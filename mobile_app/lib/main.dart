import 'package:flutter/material.dart';

import 'screens/dashboard.dart';
import 'screens/history_screen.dart';
import 'screens/result_screen.dart';
import 'screens/scan_screen.dart';

void main() {
  runApp(const ThermalHealthScannerApp());
}

class ThermalHealthScannerApp extends StatelessWidget {
  const ThermalHealthScannerApp({super.key});

  @override
  Widget build(BuildContext context) {
    const base = Color(0xFF0F766E);
    final colorScheme = ColorScheme.fromSeed(
      seedColor: base,
      brightness: Brightness.light,
    );

    return MaterialApp(
      title: 'Thermal Health Scanner',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: colorScheme,
        scaffoldBackgroundColor: const Color(0xFFF5F7F4),
        useMaterial3: true,
        appBarTheme: const AppBarTheme(
          backgroundColor: Colors.transparent,
          elevation: 0,
          surfaceTintColor: Colors.transparent,
        ),
        cardTheme: CardThemeData(
          elevation: 0,
          color: Colors.white,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(28),
          ),
        ),
        inputDecorationTheme: InputDecorationTheme(
          filled: true,
          fillColor: Colors.white,
          contentPadding: const EdgeInsets.symmetric(horizontal: 18, vertical: 18),
          border: OutlineInputBorder(
            borderRadius: BorderRadius.circular(20),
            borderSide: BorderSide.none,
          ),
          enabledBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(20),
            borderSide: const BorderSide(color: Color(0xFFD8E3DE)),
          ),
          focusedBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(20),
            borderSide: BorderSide(color: colorScheme.primary, width: 1.5),
          ),
        ),
        filledButtonTheme: FilledButtonThemeData(
          style: FilledButton.styleFrom(
            backgroundColor: const Color(0xFF0F766E),
            foregroundColor: Colors.white,
            padding: const EdgeInsets.symmetric(horizontal: 22, vertical: 18),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(18),
            ),
            textStyle: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700),
          ),
        ),
        textTheme: const TextTheme(
          displaySmall: TextStyle(fontSize: 38, fontWeight: FontWeight.w800, height: 1.05),
          headlineMedium: TextStyle(fontSize: 28, fontWeight: FontWeight.w800, height: 1.1),
          headlineSmall: TextStyle(fontSize: 22, fontWeight: FontWeight.w700, height: 1.2),
          titleLarge: TextStyle(fontSize: 18, fontWeight: FontWeight.w700),
          titleMedium: TextStyle(fontSize: 16, fontWeight: FontWeight.w700),
          bodyLarge: TextStyle(fontSize: 16, height: 1.5, color: Color(0xFF43524D)),
          bodyMedium: TextStyle(fontSize: 14, height: 1.5, color: Color(0xFF5B6C66)),
        ),
      ),
      initialRoute: '/',
      routes: {
        '/': (context) => const DashboardScreen(),
        '/scan': (context) => const ScanScreen(),
        '/history': (context) => const HistoryScreen(),
      },
      onGenerateRoute: (settings) {
        if (settings.name == '/result') {
          return MaterialPageRoute<void>(
            builder: (_) => ResultScreen(result: settings.arguments),
          );
        }
        return null;
      },
    );
  }
}
