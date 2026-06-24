-- Base de datos para Autenticación
CREATE DATABASE auth_db;
GO
USE auth_db;
CREATE TABLE users (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL -- 'PATIENT', 'DOCTOR', 'ADMIN'
);

-- Base de datos para Gestión Médica
CREATE DATABASE medical_db;
GO
USE medical_db;
CREATE TABLE doctors (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    specialty VARCHAR(100) NOT NULL,
    schedule_info VARCHAR(255) -- Ej: "Lunes a Viernes 9:00-17:00"
);

-- Base de datos para Citas
CREATE DATABASE appointment_db;
GO
USE appointment_db;
CREATE TABLE appointments (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    patient_id BIGINT NOT NULL,
    doctor_id BIGINT NOT NULL,
    appointment_date DATETIME2 NOT NULL,
    status VARCHAR(20) NOT NULL -- 'PENDING', 'CONFIRMED', 'CANCELLED'
);