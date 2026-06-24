-- Base de datos para Citas (Actualizada)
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
