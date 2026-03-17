import { useEffect, useState } from 'react';
import { api } from '../services/api';

export function PatientsPage() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({ name: '', age: '', gender: 'Female' });

  const loadPatients = () => api.getPatients().then(setPatients).catch(console.error);

  useEffect(() => {
    loadPatients();
  }, []);

  const createPatient = async (event) => {
    event.preventDefault();
    await api.createPatient({ ...form, age: Number(form.age) });
    setForm({ name: '', age: '', gender: 'Female' });
    loadPatients();
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <form className="card-surface p-8" onSubmit={createPatient}>
        <h1 className="text-3xl font-bold text-hospital-text">Patient Records</h1>
        <p className="mt-2 text-hospital-muted">Add and manage hospital patient profiles for thermal screening.</p>
        <div className="mt-6 space-y-4">
          <input className="w-full rounded-2xl border border-hospital-line px-4 py-3" placeholder="Patient name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="w-full rounded-2xl border border-hospital-line px-4 py-3" placeholder="Age" type="number" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
          <select className="w-full rounded-2xl border border-hospital-line px-4 py-3" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
            <option>Female</option>
            <option>Male</option>
            <option>Other</option>
          </select>
          <button className="rounded-2xl bg-hospital-teal px-5 py-3 text-sm font-semibold text-white" type="submit">Add Patient</button>
        </div>
      </form>

      <section className="card-surface p-8">
        <h2 className="text-xl font-semibold text-hospital-text">Registered Patients</h2>
        <div className="mt-5 space-y-4">
          {patients.map((patient) => (
            <div key={patient.id} className="rounded-2xl border border-hospital-line px-5 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-hospital-text">{patient.name}</p>
                  <p className="text-sm text-hospital-muted">{patient.age} years • {patient.gender}</p>
                </div>
                <div className="rounded-full bg-hospital-teal/10 px-3 py-1 text-xs font-semibold text-hospital-teal">
                  {patient.total_scans} scans
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
