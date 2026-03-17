import 'package:flutter/material.dart';

import '../models/scan_result.dart';
import '../services/api_service.dart';

class HistoryScreen extends StatefulWidget {
  const HistoryScreen({super.key});

  @override
  State<HistoryScreen> createState() => _HistoryScreenState();
}

class _HistoryScreenState extends State<HistoryScreen> {
  late Future<List<ScanResult>> _historyFuture;

  @override
  void initState() {
    super.initState();
    _historyFuture = ApiService().fetchHistory();
  }

  Future<void> _refresh() async {
    setState(() {
      _historyFuture = ApiService().fetchHistory();
    });
    await _historyFuture;
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            colors: [Color(0xFFF5F7F4), Color(0xFFEEF6F1)],
          ),
        ),
        child: SafeArea(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(20, 12, 20, 28),
            child: Center(
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 980),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        IconButton.filledTonal(
                          onPressed: () => Navigator.pop(context),
                          icon: const Icon(Icons.arrow_back_rounded),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text('Scan history', style: theme.textTheme.headlineMedium),
                              const SizedBox(height: 4),
                              Text(
                                'Review recent readings and open any record for the full recommendation.',
                                style: theme.textTheme.bodyLarge,
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 18),
                    Expanded(
                      child: FutureBuilder<List<ScanResult>>(
                        future: _historyFuture,
                        builder: (context, snapshot) {
                          if (snapshot.connectionState == ConnectionState.waiting) {
                            return const Center(child: CircularProgressIndicator());
                          }
                          if (snapshot.hasError) {
                            return Center(
                              child: _MessageCard(
                                title: 'Unable to load scan history',
                                text: 'Check whether the backend API is running and try again.',
                                action: FilledButton(
                                  onPressed: _refresh,
                                  child: const Text('Try Again'),
                                ),
                              ),
                            );
                          }

                          final history = snapshot.data ?? [];
                          if (history.isEmpty) {
                            return const Center(
                              child: _MessageCard(
                                title: 'No scans available yet',
                                text: 'Create your first scan to populate this workspace.',
                              ),
                            );
                          }

                          return RefreshIndicator(
                            onRefresh: _refresh,
                            child: ListView.separated(
                              padding: const EdgeInsets.only(top: 6, bottom: 12),
                              itemCount: history.length,
                              separatorBuilder: (_, __) => const SizedBox(height: 14),
                              itemBuilder: (context, index) {
                                final scan = history[index];
                                return _HistoryCard(scan: scan);
                              },
                            ),
                          );
                        },
                      ),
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
}

class _HistoryCard extends StatelessWidget {
  const _HistoryCard({required this.scan});

  final ScanResult scan;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return InkWell(
      borderRadius: BorderRadius.circular(28),
      onTap: () => Navigator.pushNamed(context, '/result', arguments: scan),
      child: Ink(
        padding: const EdgeInsets.all(20),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(28),
          border: Border.all(color: const Color(0xFFD9E5DE)),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Expanded(
                  child: Text(scan.patientName, style: theme.textTheme.titleLarge),
                ),
                _StatusBadge(status: scan.status),
              ],
            ),
            const SizedBox(height: 10),
            Wrap(
              spacing: 10,
              runSpacing: 10,
              children: [
                _HistoryMeta(label: 'Temp', value: '${scan.temperature.toStringAsFixed(1)} C'),
                _HistoryMeta(label: 'Risk', value: '${scan.riskScore}'),
                _HistoryMeta(label: 'Recorded', value: _formatRecorded(scan.createdAt)),
              ],
            ),
            const SizedBox(height: 14),
            Text(scan.summary, style: theme.textTheme.bodyLarge),
          ],
        ),
      ),
    );
  }

  static String _formatRecorded(String createdAt) {
    final date = DateTime.tryParse(createdAt);
    if (date == null) return createdAt;
    final local = date.toLocal();
    final minute = local.minute.toString().padLeft(2, '0');
    return '${local.day}/${local.month}/${local.year} ${local.hour}:$minute';
  }
}

class _HistoryMeta extends StatelessWidget {
  const _HistoryMeta({required this.label, required this.value});

  final String label;
  final String value;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
      decoration: BoxDecoration(
        color: const Color(0xFFF3F7F4),
        borderRadius: BorderRadius.circular(999),
      ),
      child: Text('$label: $value'),
    );
  }
}

class _StatusBadge extends StatelessWidget {
  const _StatusBadge({required this.status});

  final String status;

  @override
  Widget build(BuildContext context) {
    Color background;
    Color foreground;

    switch (status) {
      case 'High Risk':
        background = const Color(0xFFF7D9D9);
        foreground = const Color(0xFF8E2727);
        break;
      case 'Moderate Risk':
        background = const Color(0xFFF8E6C7);
        foreground = const Color(0xFF9D6517);
        break;
      default:
        background = const Color(0xFFDFF3E8);
        foreground = const Color(0xFF1A7A4C);
    }

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
      decoration: BoxDecoration(
        color: background,
        borderRadius: BorderRadius.circular(999),
      ),
      child: Text(
        status,
        style: TextStyle(color: foreground, fontWeight: FontWeight.w700),
      ),
    );
  }
}

class _MessageCard extends StatelessWidget {
  const _MessageCard({required this.title, required this.text, this.action});

  final String title;
  final String text;
  final Widget? action;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Container(
      width: 460,
      padding: const EdgeInsets.all(24),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(28),
        border: Border.all(color: const Color(0xFFD9E5DE)),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: theme.textTheme.headlineSmall),
          const SizedBox(height: 10),
          Text(text, style: theme.textTheme.bodyLarge),
          if (action != null) ...[
            const SizedBox(height: 18),
            action!,
          ],
        ],
      ),
    );
  }
}
