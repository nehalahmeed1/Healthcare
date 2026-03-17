import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;

import '../models/scan_result.dart';

class ApiService {
  ApiService({http.Client? client, String? baseUrl})
      : _client = client ?? http.Client(),
        _baseUrl = baseUrl ?? _resolveBaseUrl();

  final http.Client _client;
  final String _baseUrl;

  // Use an emulator-friendly default while still supporting desktop and manual overrides.
  static String _resolveBaseUrl() {
    const override = String.fromEnvironment('API_BASE_URL');
    if (override.isNotEmpty) {
      return override;
    }
    if (kIsWeb) {
      return 'http://127.0.0.1:8000';
    }
    if (Platform.isAndroid) {
      return 'http://10.0.2.2:8000';
    }
    return 'http://127.0.0.1:8000';
  }

  Future<ScanResult> submitScan({
    required String patientName,
    required double temperature,
    required List<String> symptoms,
  }) async {
    final response = await _client.post(
      Uri.parse('$_baseUrl/scan'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({
        'patient_name': patientName,
        'temperature': temperature,
        'symptoms': symptoms,
      }),
    );

    if (response.statusCode != 200) {
      throw Exception('Failed to submit scan.');
    }

    return ScanResult.fromJson(jsonDecode(response.body) as Map<String, dynamic>);
  }

  Future<List<ScanResult>> fetchHistory() async {
    final response = await _client.get(Uri.parse('$_baseUrl/history'));
    if (response.statusCode != 200) {
      throw Exception('Failed to load history.');
    }

    final data = jsonDecode(response.body) as List<dynamic>;
    return data
        .map((item) => ScanResult.fromJson(item as Map<String, dynamic>))
        .toList();
  }
}
