package com.example.appointmentservice.controller;

import com.example.appointmentservice.client.MedicalServiceClient;
import com.example.appointmentservice.dto.DoctorDto;
import com.example.appointmentservice.model.Appointment;
import com.example.appointmentservice.repository.AppointmentRepository;
import feign.FeignException;
import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@RequiredArgsConstructor
public class AppointmentController {

    private final AppointmentRepository appointmentRepository;
    private final MedicalServiceClient medicalServiceClient;
    private final RabbitTemplate rabbitTemplate;

    @PostMapping
    public ResponseEntity<?> createAppointment(@RequestBody Appointment appointment) {
        try {
            // 1. Validar que el doctor existe mediante Feign
            DoctorDto doctor = medicalServiceClient.getDoctorById(appointment.getDoctorId());

            // 2. Si el Fallback de Resilience4j se activó (Servicio caído)
            if (doctor.getName().equals("Doctor no disponible")) {
                return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                        .body("El servicio médico no está disponible. Intente más tarde.");
            }

            // 3. Guardar la cita
            appointment.setStatus("CONFIRMED");
            Appointment savedAppointment = appointmentRepository.save(appointment);

            // 4. Enviar evento a RabbitMQ
            rabbitTemplate.convertAndSend("appointment_exchange", "appointment.created", savedAppointment);

            return ResponseEntity.status(HttpStatus.CREATED).body(savedAppointment);

        } catch (FeignException.NotFound e) {
            // Si OpenFeign recibe un 404 del Medical Service
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Error: El doctor con ID " + appointment.getDoctorId() + " no existe.");
        } catch (Exception e) {
            // Cualquier otro error no controlado
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error interno al procesar la cita: " + e.getMessage());
        }
    }

    @GetMapping
    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    @GetMapping("/patient/{patientId}")
    public List<Appointment> getAppointmentsByPatient(@PathVariable Long patientId) {
        return appointmentRepository.findByPatientId(patientId);
    }

    @GetMapping("/doctor/{doctorId}")
    public List<Appointment> getAppointmentsByDoctor(@PathVariable Long doctorId) {
        return appointmentRepository.findByDoctorId(doctorId);
    }

    @PutMapping("/{id}/cancel")
    public ResponseEntity<?> cancelAppointment(@PathVariable Long id) {
        return appointmentRepository.findById(id)
                .map(appointment -> {
                    appointment.setStatus("CANCELLED");
                    return ResponseEntity.ok(appointmentRepository.save(appointment));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}