# Thermal Health Scanner Architecture

## System Overview

Thermal Health Scanner is a hospital-focused thermal triage platform for front-desk screening teams, nurses, and administrators. The application helps staff capture thermal readings, record symptoms, classify risk using a rule-based AI triage engine, and review historical scans and patient records from a unified dashboard. The system is designed as a modern web application for clinics and hospitals that need a lightweight intake and monitoring workflow.

## Target Users

- Hospital reception teams
- Nurses and triage staff
- Clinic administrators
- Screening desk operators

## Technology Stack

- Frontend: React, Vite, TailwindCSS, React Router
- Backend: Node.js, Express
- Database: PostgreSQL
- AI Layer: Rule-based triage service

## Backend Layers

- `routes`: request routing and endpoint definitions
- `controllers`: orchestration of HTTP input/output
- `models`: SQL access and data retrieval
- `services`: triage logic and domain calculations
- `middleware`: error handling and 404 handling
- `config`: PostgreSQL connection setup

## Frontend Layers

- `layouts`: shared application shell
- `components`: reusable dashboard cards, tables, status badges, and form blocks
- `pages`: route-level screens for dashboard, scanner, history, AI analysis, patient records, and admin panel
- `services`: API client for backend communication

## Core Modules

1. Dashboard
2. Thermal Scanner
3. Scan History
4. AI Risk Analysis
5. Patient Records
6. Admin Panel

## Triage Rules

- Temperature below 37.5 C -> Normal
- Temperature from 37.5 C to 38.5 C -> Monitor
- Temperature above 38.5 C -> High Risk
- Symptoms can escalate the risk level by one band

## Database Design

### Table: patients
- `id` UUID primary key
- `name` VARCHAR(120) not null
- `age` INTEGER not null
- `gender` VARCHAR(20) not null
- `created_at` TIMESTAMP default now()

### Table: scans
- `id` UUID primary key
- `patient_id` UUID references patients(id)
- `temperature` NUMERIC(4,1) not null
- `symptoms` TEXT[] not null
- `risk` VARCHAR(20) not null
- `recommendation` TEXT not null
- `created_at` TIMESTAMP default now()

## Key API Endpoints

- `GET /api/health`
- `GET /api/dashboard/summary`
- `GET /api/scans`
- `POST /api/scans/analyze`
- `POST /api/scans`
- `GET /api/scans/:id`
- `GET /api/patients`
- `POST /api/patients`
- `GET /api/patients/:id/scans`
- `GET /api/admin/overview`

## Deployment

- Frontend served with Vite during development and static hosting in production
- Backend served through Express
- PostgreSQL runs locally, on Docker, or in managed cloud hosting
