import { Camera, RotateCcw, Thermometer } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { StatusBadge } from '../components/StatusBadge';

const symptomOptions = ['Fever', 'Cough', 'Fatigue', 'Breathing difficulty', 'Headache'];

function isValidTemperature(value) {
  const number = Number(value);
  return Number.isFinite(number) && number >= 34 && number <= 43;
}

export function ScannerPage() {
  const fileInputRef = useRef(null);
  const [patients, setPatients] = useState([]);
  const [patientsError, setPatientsError] = useState('');
  const [submitMessage, setSubmitMessage] = useState({ type: '', text: '' });
  const [form, setForm] = useState({ patientId: '', temperature: '36.8', symptoms: [] });
  const [analysis, setAnalysis] = useState({ risk: 'Normal', recommendation: 'Patient is stable. Continue routine observation.', symptomScore: 0 });
  const [capturedPhoto, setCapturedPhoto] = useState(null);
  const [cameraMessage, setCameraMessage] = useState('');

  const hasPatients = patients.length > 0;
  const temperatureValid = isValidTemperature(form.temperature);
  const temperatureValue = temperatureValid ? Number(form.temperature) : null;

  useEffect(() => {
    api.getPatients()
      .then((items) => {
        setPatients(items);
        setPatientsError('');
        setForm((current) => ({
          ...current,
          patientId: current.patientId || items[0]?.id || '',
        }));
      })
      .catch((error) => {
        setPatients([]);
        setPatientsError(error.message);
      });
  }, []);

  useEffect(() => {
    if (!temperatureValid) {
      setAnalysis({
        risk: 'Normal',
        recommendation: 'Enter a temperature between 34 C and 43 C to view the AI recommendation.',
        symptomScore: 0,
      });
      return;
    }

    const payload = {
      temperature: temperatureValue,
      symptoms: form.symptoms,
    };

    api.analyzeScan(payload).then(setAnalysis).catch((error) => {
      setAnalysis({
        risk: 'Normal',
        recommendation: error.message,
        symptomScore: 0,
      });
    });
  }, [form.temperature, form.symptoms, temperatureValid, temperatureValue]);

  useEffect(() => () => {
    if (capturedPhoto?.previewUrl) {
      URL.revokeObjectURL(capturedPhoto.previewUrl);
    }
  }, [capturedPhoto]);

  const selectedPatient = useMemo(
    () => patients.find((patient) => patient.id === form.patientId),
    [patients, form.patientId],
  );

  const toggleSymptom = (symptom) => {
    setSubmitMessage({ type: '', text: '' });
    setForm((current) => ({
      ...current,
      symptoms: current.symptoms.includes(symptom)
        ? current.symptoms.filter((item) => item !== symptom)
        : [...current.symptoms, symptom],
    }));
  };

  const openCamera = () => {
    setCameraMessage('');
    fileInputRef.current?.click();
  };

  const handlePhotoCapture = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      setCameraMessage('Please capture an image file.');
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    setCapturedPhoto((current) => {
      if (current?.previewUrl) {
        URL.revokeObjectURL(current.previewUrl);
      }

      return {
        fileName: file.name,
        previewUrl,
      };
    });

    setCameraMessage('Photo captured on this device for reference. It is previewed here but not stored with the scan yet.');
  };

  const submitScan = async (event) => {
    event.preventDefault();
    setSubmitMessage({ type: '', text: '' });

    if (!hasPatients || !form.patientId) {
      setSubmitMessage({ type: 'error', text: 'Create a patient record before submitting a scan.' });
      return;
    }

    if (!temperatureValid) {
      setSubmitMessage({ type: 'error', text: 'Temperature must be between 34 C and 43 C.' });
      return;
    }

    try {
      await api.createScan({
        patientId: form.patientId,
        temperature: temperatureValue,
        symptoms: form.symptoms,
      });
      setSubmitMessage({ type: 'success', text: 'Scan submitted successfully.' });
    } catch (error) {
      setSubmitMessage({ type: 'error', text: error.message });
    }
  };

  const resetForm = () => {
    setSubmitMessage({ type: '', text: '' });
    setCameraMessage('');
    setCapturedPhoto((current) => {
      if (current?.previewUrl) {
        URL.revokeObjectURL(current.previewUrl);
      }
      return null;
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setForm((current) => ({
      ...current,
      temperature: '36.8',
      symptoms: [],
      patientId: patients[0]?.id || current.patientId,
    }));
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <form className="card-surface p-8" onSubmit={submitScan}>
        <h1 className="text-3xl font-bold text-hospital-text">Thermal Scanner</h1>
        <p className="mt-2 text-hospital-muted">Capture a temperature reading and symptom set for triage.</p>

        {!hasPatients && (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-amber-800">
            <p className="font-semibold">No patients available yet.</p>
            <p className="mt-1">Add a patient first from <Link to="/patients" className="font-semibold underline">Patient Records</Link>.</p>
            {patientsError && <p className="mt-2 text-rose-700">{patientsError}</p>}
          </div>
        )}

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <label className="space-y-2 text-sm font-medium text-hospital-text">
            Patient
            <select
              className="w-full rounded-2xl border border-hospital-line px-4 py-3"
              value={form.patientId}
              onChange={(e) => setForm({ ...form, patientId: e.target.value })}
              disabled={!hasPatients}
            >
              {patients.map((patient) => (
                <option key={patient.id} value={patient.id}>{patient.name}</option>
              ))}
            </select>
          </label>
          <label className="space-y-2 text-sm font-medium text-hospital-text">
            Temperature
            <input
              type="number"
              step="0.1"
              min="34"
              max="43"
              className="w-full rounded-2xl border border-hospital-line px-4 py-3"
              value={form.temperature}
              onChange={(e) => setForm({ ...form, temperature: e.target.value })}
            />
            {!temperatureValid && (
              <span className="text-xs text-rose-700">Enter a temperature between 34 C and 43 C.</span>
            )}
          </label>
        </div>

        <div className="mt-6 rounded-[28px] bg-slate-900 p-8 text-center text-white">
          <div className="mb-3 inline-flex rounded-2xl bg-white/10 p-3"><Thermometer size={28} /></div>
          <p className="text-sm uppercase tracking-[0.2em] text-white/60">Live Reading</p>
          <p className="mt-3 text-6xl font-bold">{temperatureValid ? `${temperatureValue.toFixed(1)} C` : '--.- C'}</p>
          {selectedPatient && <p className="mt-3 text-sm text-white/70">Patient: {selectedPatient.name}</p>}
        </div>

        <div className="mt-6 rounded-[28px] border border-hospital-line bg-white p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-hospital-muted">Mobile Camera Capture</p>
              <p className="mt-2 max-w-2xl text-sm text-hospital-muted">
                Use your phone camera to attach a visible-light reference photo while recording the scan.
                This does not read thermal data from the phone hardware.
              </p>
            </div>
            <button type="button" onClick={openCamera} className="inline-flex items-center gap-2 rounded-2xl border border-hospital-line px-5 py-3 text-sm font-semibold text-hospital-text">
              <Camera size={16} />
              Open Camera
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={handlePhotoCapture}
          />
          {cameraMessage && (
            <p className="mt-4 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-hospital-muted">{cameraMessage}</p>
          )}
          {capturedPhoto && (
            <div className="mt-4 overflow-hidden rounded-[24px] border border-hospital-line">
              <img
                src={capturedPhoto.previewUrl}
                alt="Captured patient reference"
                className="h-64 w-full object-cover"
              />
              <div className="border-t border-hospital-line px-4 py-3 text-sm text-hospital-muted">
                {capturedPhoto.fileName}
              </div>
            </div>
          )}
        </div>

        <div className="mt-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-hospital-muted">Symptoms Checklist</p>
          <div className="grid gap-3 md:grid-cols-2">
            {symptomOptions.map((symptom) => (
              <button key={symptom} type="button" onClick={() => toggleSymptom(symptom)} className={`rounded-2xl border px-4 py-4 text-left text-sm font-medium ${form.symptoms.includes(symptom) ? 'border-hospital-teal bg-hospital-teal/10 text-hospital-teal' : 'border-hospital-line bg-white text-hospital-text'}`}>
                {symptom}
              </button>
            ))}
          </div>
        </div>

        {submitMessage.text && (
          <div className={`mt-6 rounded-2xl px-4 py-4 text-sm ${submitMessage.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
            {submitMessage.text}
          </div>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          <button className="rounded-2xl bg-hospital-teal px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50" type="submit" disabled={!hasPatients || !temperatureValid}>
            Submit Scan
          </button>
          <button className="inline-flex items-center gap-2 rounded-2xl border border-hospital-line px-5 py-3 text-sm font-semibold text-hospital-text" type="button" onClick={resetForm}><RotateCcw size={16} /> Reset</button>
        </div>
      </form>

      <aside className="card-surface p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-hospital-muted">AI Result Card</p>
        <div className="mt-6 rounded-[28px] bg-gradient-to-br from-hospital-teal to-cyan-700 p-6 text-white">
          <p className="text-sm text-white/70">Risk Level</p>
          <div className="mt-3"><StatusBadge value={analysis.risk} /></div>
          <p className="mt-6 text-sm text-white/70">Recommendation</p>
          <p className="mt-2 text-lg font-semibold leading-8">{analysis.recommendation}</p>
          <p className="mt-6 text-sm text-white/70">Symptoms contributing to escalation</p>
          <p className="mt-2 text-3xl font-bold">{analysis.symptomScore || 0}</p>
        </div>
      </aside>
    </div>
  );
}
