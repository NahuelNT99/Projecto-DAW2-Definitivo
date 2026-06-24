package com.example.appointmentservice.client;

import com.example.appointmentservice.dto.DoctorDto;
import org.springframework.stereotype.Component;

@Component
public class MedicalServiceFallback implements MedicalServiceClient {

    @Override
    public DoctorDto getDoctorById(Long id) {
        // Este método se ejecuta cuando el Medical Service está caído
        return DoctorDto.builder()
                .id(id)
                .name("Doctor no disponible")
                .specialty("Servicio médico no disponible")
                .scheduleInfo("N/A")
                .build();
    }
}