import 'package:flutter/material.dart';

class DashboardScreen extends StatelessWidget {
  const DashboardScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            colors: [Color(0xFFF5F7F4), Color(0xFFEAF5EF), Color(0xFFF9FBF8)],
          ),
        ),
        child: SafeArea(
          child: SingleChildScrollView(
            padding: const EdgeInsets.fromLTRB(20, 12, 20, 28),
            child: Center(
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 1080),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Container(
                          width: 52,
                          height: 52,
                          decoration: BoxDecoration(
                            borderRadius: BorderRadius.circular(18),
                            gradient: const LinearGradient(
                              colors: [Color(0xFF0F766E), Color(0xFF22A06B)],
                            ),
                          ),
                          child: const Icon(Icons.thermostat_rounded, color: Colors.white, size: 28),
                        ),
                        const SizedBox(width: 14),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text('Thermal Health Scanner', style: theme.textTheme.titleLarge),
                              const SizedBox(height: 2),
                              Text(
                                'Rapid triage workspace for clinic intake and field screening.',
                                style: theme.textTheme.bodyMedium,
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 22),
                    Container(
                      padding: const EdgeInsets.all(28),
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(32),
                        gradient: const LinearGradient(
                          begin: Alignment.topLeft,
                          end: Alignment.bottomRight,
                          colors: [Color(0xFF103C39), Color(0xFF0F766E), Color(0xFF29A37E)],
                        ),
                        boxShadow: const [
                          BoxShadow(
                            color: Color(0x26103C39),
                            blurRadius: 30,
                            offset: Offset(0, 16),
                          ),
                        ],
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                            decoration: BoxDecoration(
                              color: Colors.white.withOpacity(0.14),
                              borderRadius: BorderRadius.circular(999),
                            ),
                            child: const Text(
                              'SCREENING CONSOLE',
                              style: TextStyle(
                                color: Colors.white,
                                fontSize: 12,
                                letterSpacing: 1.2,
                                fontWeight: FontWeight.w700,
                              ),
                            ),
                          ),
                          const SizedBox(height: 22),
                          Text(
                            'Fast temperature screening with calm, operator-friendly workflows.',
                            style: theme.textTheme.displaySmall?.copyWith(
                              color: Colors.white,
                              fontSize: 34,
                            ),
                          ),
                          const SizedBox(height: 14),
                          Text(
                            'Capture readings, attach symptoms, review AI-assisted recommendations, and move the next patient through intake without digging through cluttered screens.',
                            style: theme.textTheme.bodyLarge?.copyWith(
                              color: Colors.white.withOpacity(0.84),
                            ),
                          ),
                          const SizedBox(height: 26),
                          const Wrap(
                            spacing: 12,
                            runSpacing: 12,
                            children: [
                              _InfoPill(label: 'Realtime Triage'),
                              _InfoPill(label: 'History Tracking'),
                              _InfoPill(label: 'Emulator + Desktop Ready'),
                            ],
                          ),
                          const SizedBox(height: 28),
                          Wrap(
                            spacing: 14,
                            runSpacing: 14,
                            children: [
                              FilledButton.icon(
                                onPressed: () => Navigator.pushNamed(context, '/scan'),
                                icon: const Icon(Icons.center_focus_strong_rounded),
                                label: const Text('Start New Scan'),
                                style: FilledButton.styleFrom(
                                  backgroundColor: Colors.white,
                                  foregroundColor: const Color(0xFF0F4E49),
                                ),
                              ),
                              OutlinedButton.icon(
                                onPressed: () => Navigator.pushNamed(context, '/history'),
                                icon: const Icon(Icons.history_rounded),
                                label: const Text('Review History'),
                                style: OutlinedButton.styleFrom(
                                  foregroundColor: Colors.white,
                                  side: BorderSide(color: Colors.white.withOpacity(0.4)),
                                  padding: const EdgeInsets.symmetric(horizontal: 22, vertical: 18),
                                  shape: RoundedRectangleBorder(
                                    borderRadius: BorderRadius.circular(18),
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(height: 22),
                    LayoutBuilder(
                      builder: (context, constraints) {
                        final stacked = constraints.maxWidth < 860;
                        return Flex(
                          direction: stacked ? Axis.vertical : Axis.horizontal,
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Expanded(
                              flex: 3,
                              child: _FeaturePanel(
                                title: 'Workflow at a glance',
                                subtitle: 'A compact intake flow designed for speed and clarity.',
                                children: [
                                  _FeatureRow(
                                    icon: Icons.device_thermostat_rounded,
                                    title: 'Thermal capture',
                                    text: 'Record body temperature with guided validation and immediate classification.',
                                  ),
                                  _FeatureRow(
                                    icon: Icons.psychology_alt_rounded,
                                    title: 'Risk scoring',
                                    text: 'Convert readings and symptoms into low, moderate, or high-risk recommendations.',
                                  ),
                                  _FeatureRow(
                                    icon: Icons.folder_open_rounded,
                                    title: 'Persistent history',
                                    text: 'Revisit recent scans quickly when a patient needs follow-up or escalation.',
                                  ),
                                ],
                              ),
                            ),
                            SizedBox(width: stacked ? 0 : 18, height: stacked ? 18 : 0),
                            const Expanded(
                              flex: 2,
                              child: _FeaturePanel(
                                title: 'Operator checklist',
                                subtitle: 'Use this sequence at the front desk or on-site.',
                                accent: Color(0xFFE8F7EF),
                                children: [
                                  _ChecklistRow(index: '01', text: 'Open a new scan for the patient.'),
                                  _ChecklistRow(index: '02', text: 'Enter the temperature and optional symptoms.'),
                                  _ChecklistRow(index: '03', text: 'Review the result card and suggested next step.'),
                                  _ChecklistRow(index: '04', text: 'Use history for repeat readings or audits.'),
                                ],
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
}

class _InfoPill extends StatelessWidget {
  const _InfoPill({required this.label});

  final String label;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
      decoration: BoxDecoration(
        color: Colors.white.withOpacity(0.12),
        borderRadius: BorderRadius.circular(999),
        border: Border.all(color: Colors.white.withOpacity(0.2)),
      ),
      child: Text(
        label,
        style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600),
      ),
    );
  }
}

class _FeaturePanel extends StatelessWidget {
  const _FeaturePanel({
    required this.title,
    required this.subtitle,
    required this.children,
    this.accent = Colors.white,
  });

  final String title;
  final String subtitle;
  final List<Widget> children;
  final Color accent;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(24),
      decoration: BoxDecoration(
        color: accent,
        borderRadius: BorderRadius.circular(28),
        border: Border.all(color: const Color(0xFFD9E5DE)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: theme.textTheme.headlineSmall),
          const SizedBox(height: 8),
          Text(subtitle, style: theme.textTheme.bodyLarge),
          const SizedBox(height: 18),
          ...children,
        ],
      ),
    );
  }
}

class _FeatureRow extends StatelessWidget {
  const _FeatureRow({
    required this.icon,
    required this.title,
    required this.text,
  });

  final IconData icon;
  final String title;
  final String text;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Padding(
      padding: const EdgeInsets.only(bottom: 16),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 48,
            height: 48,
            decoration: BoxDecoration(
              color: const Color(0xFFE8F7EF),
              borderRadius: BorderRadius.circular(16),
            ),
            child: Icon(icon, color: const Color(0xFF0F766E)),
          ),
          const SizedBox(width: 14),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: theme.textTheme.titleMedium),
                const SizedBox(height: 4),
                Text(text, style: theme.textTheme.bodyMedium),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _ChecklistRow extends StatelessWidget {
  const _ChecklistRow({required this.index, required this.text});

  final String index;
  final String text;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 14),
      child: Row(
        children: [
          Container(
            width: 42,
            height: 42,
            alignment: Alignment.center,
            decoration: BoxDecoration(
              color: const Color(0xFF103C39),
              borderRadius: BorderRadius.circular(14),
            ),
            child: Text(
              index,
              style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w700),
            ),
          ),
          const SizedBox(width: 14),
          Expanded(child: Text(text)),
        ],
      ),
    );
  }
}
