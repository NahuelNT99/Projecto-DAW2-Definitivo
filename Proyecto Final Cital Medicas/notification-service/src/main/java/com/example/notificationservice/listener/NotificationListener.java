package com.example.notificationservice.listener;

import com.example.notificationservice.event.AppointmentEvent;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Component
@Slf4j
public class NotificationListener {

    @RabbitListener(queues = "appointment_queue")
    public void receiveAppointmentEvent(AppointmentEvent appointment) {
        log.info("📩 [NOTIFICACIÓN] Simulando envío de correo al paciente ID: {}", appointment.getPatientId());
        log.info("📩 [DETALLES] Cita confirmada con el Doctor ID: {} para el {}",
                appointment.getDoctorId(), appointment.getAppointmentDate());
        log.info("📩 [ESTADO] Estado de la cita: {}", appointment.getStatus());

        // Aquí integrarías JavaMailSender o un servicio como SendGrid/AWS SES
        // mailSender.send(...);
    }
}