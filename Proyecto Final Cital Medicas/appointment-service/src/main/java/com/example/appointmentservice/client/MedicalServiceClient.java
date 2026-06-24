package com.example.appointmentservice.client;

import com.example.appointmentservice.dto.DoctorDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "medical-service", fallback = MedicalServiceFallback.class)
public interface MedicalServiceClient {

    @GetMapping("/api/doctors/{id}")
    DoctorDto getDoctorById(@PathVariable("id") Long id);
}