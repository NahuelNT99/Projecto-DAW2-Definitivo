-- =========================================================
-- EQUILIBRA 
-- =========================================================

-- ---------------------------------------------------------
-- 1. MICROSERVICIO DE AUTENTICACIÓN (Auth Service)
-- ---------------------------------------------------------
USE master;
GO
IF DB_ID('auth_db') IS NOT NULL DROP DATABASE auth_db;
GO
CREATE DATABASE auth_db;
GO
USE auth_db;
CREATE TABLE users (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL -- 'PATIENT', 'DOCTOR', 'ADMIN'
);
GO

-- ---------------------------------------------------------
-- 2. MICROSERVICIO MÉDICO (Medical Service)
-- ---------------------------------------------------------
USE master;
GO
IF DB_ID('medical_db') IS NOT NULL DROP DATABASE medical_db;
GO
CREATE DATABASE medical_db;
GO
USE medical_db;
CREATE TABLE doctors (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    specialty VARCHAR(100) NOT NULL,
    schedule_info VARCHAR(255) -- Ej: "Lunes a Viernes 9:00-17:00"
);
GO

-- Insertar datos semilla (Doctores de prueba)
INSERT INTO doctors (name, specialty, schedule_info) VALUES 
('Dr. Gregory House', 'Diagnóstico Médico', 'Lunes a Jueves, 09:00 - 15:00'),
('Dra. Meredith Grey', 'Cirugía General', 'Martes a Viernes, 10:00 - 18:00'),
('Dr. Stephen Strange', 'Neurología', 'Lunes, Miércoles y Viernes, 08:00 - 14:00'),
('Dra. Allison Cameron', 'Inmunología', 'Lunes a Viernes, 09:00 - 17:00');
GO

-- ---------------------------------------------------------
-- 3. MICROSERVICIO DE CITAS (Appointment Service)
-- ---------------------------------------------------------
USE master;
GO
IF DB_ID('appointment_db') IS NOT NULL DROP DATABASE appointment_db;
GO
CREATE DATABASE appointment_db;
GO
USE appointment_db;
CREATE TABLE appointments (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    patient_id BIGINT NOT NULL,
    doctor_id BIGINT NOT NULL,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    status VARCHAR(20) NOT NULL -- 'PENDING', 'CONFIRMED', 'CANCELLED'
);
GO