import { query } from '../config/db.js';

export async function getPatients() {
  const sql = `
    SELECT p.*, COUNT(s.id)::int AS total_scans
    FROM patients p
    LEFT JOIN scans s ON s.patient_id = p.id
    GROUP BY p.id
    ORDER BY p.created_at DESC
  `;
  const { rows } = await query(sql);
  return rows;
}

export async function getPatientById(patientId) {
  const sql = `
    SELECT *
    FROM patients
    WHERE id = $1
  `;
  const { rows } = await query(sql, [patientId]);
  return rows[0];
}

export async function createPatient({ name, age, gender }) {
  const sql = `
    INSERT INTO patients (name, age, gender)
    VALUES ($1, $2, $3)
    RETURNING *
  `;
  const { rows } = await query(sql, [name, age, gender]);
  return rows[0];
}

export async function getPatientScans(patientId) {
  const sql = `
    SELECT s.*, p.name AS patient_name, p.age, p.gender
    FROM scans s
    INNER JOIN patients p ON p.id = s.patient_id
    WHERE p.id = $1
    ORDER BY s.created_at DESC
  `;
  const { rows } = await query(sql, [patientId]);
  return rows;
}
