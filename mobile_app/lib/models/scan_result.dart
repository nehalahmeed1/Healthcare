class ScanResult {
  const ScanResult({
    required this.id,
    required this.patientName,
    required this.temperature,
    required this.symptoms,
    required this.status,
    required this.riskScore,
    required this.summary,
    required this.recommendation,
    required this.createdAt,
  });

  final int id;
  final String patientName;
  final double temperature;
  final List<String> symptoms;
  final String status;
  final int riskScore;
  final String summary;
  final String recommendation;
  final String createdAt;

  factory ScanResult.fromJson(Map<String, dynamic> json) {
    final rawSymptoms = json['symptoms'] as List<dynamic>? ?? <dynamic>[];
    return ScanResult(
      id: json['id'] as int? ?? 0,
      patientName: json['patient_name'] as String? ?? '',
      temperature: (json['temperature'] as num?)?.toDouble() ?? 0,
      symptoms: rawSymptoms.map((item) => item.toString()).toList(),
      status: json['status'] as String? ?? '',
      riskScore: json['risk_score'] as int? ?? 0,
      summary: json['summary'] as String? ?? '',
      recommendation: json['recommendation'] as String? ?? '',
      createdAt: json['created_at'] as String? ?? '',
    );
  }
}

