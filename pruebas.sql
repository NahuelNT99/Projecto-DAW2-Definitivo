select * from users;
select * from doctors;
select * from appointments;


USE medical_db;
GO

INSERT INTO doctors (name, specialty, schedule_info) VALUES 
('Dr. Gregory House', 'Diagnóstico Médico', 'Lunes a Jueves, 09:00 - 15:00'),
('Dra. Meredith Grey', 'Cirugía General', 'Martes a Viernes, 10:00 - 18:00'),
('Dr. Stephen Strange', 'Neurología', 'Lunes, Miércoles y Viernes, 08:00 - 14:00'),
('Dra. Allison Cameron', 'Inmunología', 'Lunes a Viernes, 09:00 - 17:00');