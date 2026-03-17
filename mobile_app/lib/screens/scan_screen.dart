import 'package:flutter/material.dart';

import '../services/api_service.dart';

class ScanScreen extends StatefulWidget {
  const ScanScreen({super.key});

  @override
  State<ScanScreen> createState() => _ScanScreenState();
}

class _ScanScreenState extends State<ScanScreen> {
  final _formKey = GlobalKey<FormState>();
  final _nameController = TextEditingController();
  final _temperatureController = TextEditingController();
  final _symptomsController = TextEditingController();
  final _apiService = ApiService();
  bool _submitting = false;

  @override
  void dispose() {
    _nameController.dispose();
    _temperatureController.dispose();
    _symptomsController.dispose();
    super.dispose();
  }

  Future<void> _submit() async {
    if (!_formKey.currentState!.validate()) return;

    setState(() => _submitting = true);
    try {
      final result = await _apiService.submitScan(
        patientName: _nameController.text.trim(),
        temperature: double.parse(_temperatureController.text.trim()),
        symptoms: _symptomsController.text
            .split(',')
            .map((item) => item.trim())
            .where((item) => item.isNotEmpty)
            .toList(),
      );

      if (!mounted) return;
      Navigator.pushNamed(context, '/result', arguments: result);
    } catch (_) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Unable to submit scan. Check backend connection.')),
      );
    } finally {
      if (mounted) {
        setState(() => _submitting = false);
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [Color(0xFFF1F7F3), Color(0xFFF8FAF8)],
          ),
        ),
        child: SafeArea(
          child: SingleChildScrollView(
            padding: const EdgeInsets.fromLTRB(20, 12, 20, 28),
            child: Center(
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 920),
                child: Column(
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
                        color: const Color(0xFF103C39),
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'New thermal scan',
                            style: theme.textTheme.headlineMedium?.copyWith(color: Colors.white),
                          ),
                          const SizedBox(height: 12),
                          Text(
                            'Record the patient details below. The system will return a risk band, summary, and recommendation immediately after submission.',
                            style: theme.textTheme.bodyLarge?.copyWith(
                              color: Colors.white.withOpacity(0.82),
                            ),
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(height: 20),
                    Container(
                      padding: const EdgeInsets.all(24),
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.circular(28),
                        border: Border.all(color: const Color(0xFFD9E5DE)),
                      ),
                      child: Form(
                        key: _formKey,
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text('Patient details', style: theme.textTheme.headlineSmall),
                            const SizedBox(height: 8),
                            Text(
                              'Use comma-separated symptoms like cough, fatigue, or chills.',
                              style: theme.textTheme.bodyLarge,
                            ),
                            const SizedBox(height: 20),
                            LayoutBuilder(
                              builder: (context, constraints) {
                                final stacked = constraints.maxWidth < 700;
                                return Flex(
                                  direction: stacked ? Axis.vertical : Axis.horizontal,
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Expanded(
                                      child: TextFormField(
                                        controller: _nameController,
                                        decoration: const InputDecoration(
                                          labelText: 'Patient name',
                                          prefixIcon: Icon(Icons.person_outline_rounded),
                                        ),
                                        validator: (value) => value == null || value.trim().length < 2
                                            ? 'Enter a valid name.'
                                            : null,
                                      ),
                                    ),
                                    SizedBox(width: stacked ? 0 : 16, height: stacked ? 16 : 0),
                                    Expanded(
                                      child: TextFormField(
                                        controller: _temperatureController,
                                        decoration: const InputDecoration(
                                          labelText: 'Temperature (C)',
                                          prefixIcon: Icon(Icons.thermostat_rounded),
                                        ),
                                        keyboardType: const TextInputType.numberWithOptions(decimal: true),
                                        validator: (value) {
                                          final parsed = double.tryParse(value ?? '');
                                          if (parsed == null || parsed < 30 || parsed > 45) {
                                            return 'Enter a value between 30 and 45.';
                                          }
                                          return null;
                                        },
                                      ),
                                    ),
                                  ],
                                );
                              },
                            ),
                            const SizedBox(height: 16),
                            TextFormField(
                              controller: _symptomsController,
                              decoration: const InputDecoration(
                                labelText: 'Symptoms',
                                hintText: 'cough, fatigue, headache',
                                alignLabelWithHint: true,
                                prefixIcon: Padding(
                                  padding: EdgeInsets.only(bottom: 56),
                                  child: Icon(Icons.notes_rounded),
                                ),
                              ),
                              maxLines: 4,
                            ),
                            const SizedBox(height: 22),
                            Container(
                              padding: const EdgeInsets.all(18),
                              decoration: BoxDecoration(
                                color: const Color(0xFFF4F8F5),
                                borderRadius: BorderRadius.circular(22),
                              ),
                              child: const Row(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Icon(Icons.info_outline_rounded, color: Color(0xFF0F766E)),
                                  SizedBox(width: 12),
                                  Expanded(
                                    child: Text(
                                      'This starter workflow uses rule-based risk scoring. Replace the service layer later if you want to connect a clinical model or device feed.',
                                    ),
                                  ),
                                ],
                              ),
                            ),
                            const SizedBox(height: 24),
                            SizedBox(
                              width: double.infinity,
                              child: FilledButton.icon(
                                onPressed: _submitting ? null : _submit,
                                icon: Icon(_submitting
                                    ? Icons.hourglass_top_rounded
                                    : Icons.analytics_rounded),
                                label: Text(_submitting ? 'Submitting scan...' : 'Analyze Scan'),
                              ),
                            ),
                          ],
                        ),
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
