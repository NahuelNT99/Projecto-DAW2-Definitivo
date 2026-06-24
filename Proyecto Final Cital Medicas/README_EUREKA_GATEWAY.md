# Citas Médicas Backend - Eureka + API Gateway

## Microservicios del proyecto

| Servicio | Puerto | Descripción |
|---|---:|---|
| discovery-service | 8761 | Servidor Eureka |
| api-gateway | 8080 | Entrada única a los endpoints |
| auth-service | 8081 | Registro, login y JWT |
| medical-service | 8082 | CRUD de doctores |
| appointment-service | 8083 | Gestión de citas y Feign hacia medical-service |
| notification-service | 8084 | Consume eventos RabbitMQ |

## Orden recomendado para levantar

1. Levantar SQL Server y ejecutar `Creacion BD.sql`.
2. Levantar RabbitMQ:
   ```bash
   docker run -d --name rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:3-management
   ```
3. Levantar `discovery-service`.
4. Abrir Eureka: `http://localhost:8761`.
5. Levantar `auth-service`, `medical-service`, `appointment-service`, `notification-service`.
6. Levantar `api-gateway`.

## Endpoints usando gateway

Antes se consumían los servicios directo por su puerto. Ahora puedes usar:

```txt
POST http://localhost:8080/api/auth/register
POST http://localhost:8080/api/auth/authenticate
GET  http://localhost:8080/api/doctors
POST http://localhost:8080/api/doctors
GET  http://localhost:8080/api/appointments
POST http://localhost:8080/api/appointments
```

## Cambio importante en Feign

En `appointment-service`, el cliente Feign quedó así:

```java
@FeignClient(name = "medical-service", fallback = MedicalServiceFallback.class)
```

Ya no usa:

```java
url = "http://localhost:8082"
```

porque ahora `medical-service` se resuelve desde Eureka.
