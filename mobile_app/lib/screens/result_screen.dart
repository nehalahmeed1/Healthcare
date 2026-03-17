import 'package:flutter/material.dart';

import '../models/scan_result.dart';

class ResultScreen extends StatelessWidget {
  const ResultScreen({super.key, required this.result});

  final Object? result;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final scan = result is ScanResult ? result! as ScanResult : null;

    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            colors: [Color(0xFFF4F8F5), Color(0xFFEAF4EF), Color(0xFFF9FBF9)],
          ),
        ),
        child: SafeArea(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(20, 12, 20, 28),
            child: Center(
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 960),
                child: scan == null
                    ? const Center(child: Text('No result available.'))
                    : Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          IconButton.filledTonal(
                            onPressed: () => Navigator.pop(context),
                            icon: const Icon(Icons.arrow_back_rounded),
                          ),
                          const SizedBox(height: 18),
                          Container(
                            width: double.infinity,
                            padding: const EdgeInsets.all(28),
                            decoration: BoxDecoration(
                              borderRadius: BorderRadius.circular(32),
                              gradient: LinearGradient(
                                colors: _statusColors(scan.status),
                              ),
                            ),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  scan.status,
                                  style: theme.textTheme.displaySmall?.copyWith(
                                    color: Colors.white,
                                    fontSize: 34,
                                  ),
                                ),
                                const SizedBox(height: 10),
                                Text(
                                  scan.patientName,
                                  style: theme.textTheme.titleLarge?.copyWith(color: Colors.white),
                                ),
                                const SizedBox(height: 18),
                                Wrap(
                                  spacing: 14,
                                  runSpacing: 14,
                                  children: [
                                    _MetricTile(label: 'Temperature', value: '${scan.temperature.toStringAsFixed(1)} C'),
                                    _MetricTile(label: 'Risk score', value: '${scan.riskScore}'),
                                    _MetricTile(label: 'Recorded', value: _formatRecorded(scan.createdAt)),
                                  ],
                                ),
                              ],
                            ),
                          ),
                          const SizedBox(height: 20),
                          LayoutBuilder(
                            builder: (context, constraints) {
                              final stacked = constraints.maxWidth < 760;
                              return Flex(
                                direction: stacked ? Axis.vertical : Axis.horizontal,
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Expanded(
                                    flex: 3,
                                    child: _WhitePanel(
                                      child: Column(
                                        crossAxisAlignment: CrossAxisAlignment.start,
                                        children: [
                                          Text('Clinical summary', style: theme.textTheme.headlineSmall),
                                          const SizedBox(height: 10),
                                          Text(scan.summary, style: theme.textTheme.bodyLarge),
                                          const SizedBox(height: 22),
                                          Text('Recommendation', style: theme.textTheme.titleLarge),
                                          const SizedBox(height: 10),
                                          Text(scan.recommendation, style: theme.textTheme.bodyLarge),
                                        ],
                                      ),
                                    ),
                                  ),
                                  SizedBox(width: stacked ? 0 : 18, height: stacked ? 18 : 0),
                                  Expanded(
                                    flex: 2,
                                    child: _WhitePanel(
                                      child: Column(
                                        crossAxisAlignment: CrossAxisAlignment.start,
                                        children: [
                                          Text('Symptoms', style: theme.textTheme.headlineSmall),
                                          const SizedBox(height: 14),
                                          if (scan.symptoms.isEmpty)
                                            Text('No symptoms recorded.', style: theme.textTheme.bodyLarge)
                                          else
                                            Wrap(
                                              spacing: 10,
                                              runSpacing: 10,
                                              children: scan.symptoms
                                                  .map(
                                                    (symptom) => Container(
                                                      padding: const EdgeInsets.symmetric(
                                                        horizontal: 14,
                                                        vertical: 10,
                                                      ),
                                                      decoration: BoxDecoration(
                                                        color: const Color(0xFFE9F7EF),
                                                        borderRadius: BorderRadius.circular(999),
                                                      ),
                                                      child: Text(symptom),
                                                    ),
                                                  )
                                                  .toList(),
                                            ),
                                          const SizedBox(height: 22),
                                          SizedBox(
                                            width: double.infinity,
                                            child: FilledButton(
                                              onPressed: () => Navigator.pushNamed(context, '/history'),
                                              child: const Text('Open History'),
                                            ),
                                          ),
                                        ],
                                      ),
                                    ),
                                  ),
                                ],
                              );
                            },
                          ),
                        ],
                      ),
              ),
            ),
          ),
        ),
      ),
    );
  }

  static List<Color> _statusColors(String status) {
    switch (status) {
      case 'High Risk':
        return const [Color(0xFF7A1F1F), Color(0xFFC14747)];
      case 'Moderate Risk':
        return const [Color(0xFF7A4B14), Color(0xFFD18B2E)];
      default:
        return const [Color(0xFF103C39), Color(0xFF1D8A70)];
    }
  }

  static String _formatRecorded(String createdAt) {
    final date = DateTime.tryParse(createdAt);
    if (date == null) return createdAt;
    final local = date.toLocal();
    final minute = local.minute.toString().padLeft(2, '0');
    return '${local.day}/${local.month}/${local.year} ${local.hour}:$minute';
  }
}

class _MetricTile extends StatelessWidget {
  const _MetricTile({required this.label, required this.value});

  final String label;
  final String value;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 180,
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white.withOpacity(0.16),
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: Colors.white.withOpacity(0.12)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(label, style: const TextStyle(color: Colors.white70, fontWeight: FontWeight.w600)),
          const SizedBox(height: 8),
          Text(value, style: const TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.w700)),
        ],
      ),
    );
  }
}

class _WhitePanel extends StatelessWidget {
  const _WhitePanel({required this.child});

  final Widget child;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(24),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(28),
        border: Border.all(color: const Color(0xFFD9E5DE)),
      ),
      child: child,
    );
  }
}
