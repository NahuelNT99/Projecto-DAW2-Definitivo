# Sistema de Citas Médicas - Backend

## Requisitos previos:
- Java 17
- Maven 3.8+
- SQL Server Management Studio
- Docker Desktop (para RabbitMQ)
- IntelliJ IDEA

## Configuración de Base de Datos:
1. Crear 3 bases de datos en SQL Server:
   - auth_db
   - medical_db
   - appointment_db

2. Cada base usa autenticación de Windows (integratedSecurity=true)
   O modifica el application.yaml con usuario/contraseña

## Configuración de RabbitMQ:
Ejecutar en PowerShell:
```bash
docker run -d --name rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:3-management


********************************************************************************
Ejecución de Microservicios:
Abrir cada carpeta en IntelliJ IDEA
Ejecutar cada Application:
AuthServiceApplication (puerto 8081)
MedicalServiceApplication (puerto 8082)
AppointmentServiceApplication (puerto 8083)
NotificationServiceApplication (puerto 8084)

Probar el sistema:
Registrar usuario en Auth Service
Crear doctores en Medical Service
Crear citas en Appointment Service
Ver notificaciones en Notification Service