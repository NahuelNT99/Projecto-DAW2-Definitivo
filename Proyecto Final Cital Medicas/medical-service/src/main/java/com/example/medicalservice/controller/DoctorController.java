package com.example.medicalservice.controller;

import com.example.medicalservice.model.Doctor;
import com.example.medicalservice.repository.DoctorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/doctors")
@RequiredArgsConstructor // Lombok genera el constructor con las dependencias (DoctorRepository)
public class DoctorController {

    private final DoctorRepository doctorRepository;

    // 1. Obtener todos los doctores (GET)
    @GetMapping
    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }

    // 2. Obtener un doctor por su ID (GET)
    @GetMapping("/{id}")
    public ResponseEntity<Doctor> getDoctorById(@PathVariable Long id) {
        return doctorRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // 3. Crear un nuevo doctor (POST)
    @PostMapping
    public Doctor createDoctor(@RequestBody Doctor doctor) {
        return doctorRepository.save(doctor);
    }

    // 4. Actualizar un doctor existente (PUT)
    @PutMapping("/{id}")
    public ResponseEntity<Doctor> updateDoctor(@PathVariable Long id, @RequestBody Doctor doctorDetails) {
        return doctorRepository.findById(id)
                .map(existingDoctor -> {
                    existingDoctor.setName(doctorDetails.getName());
                    existingDoctor.setSpecialty(doctorDetails.getSpecialty());
                    existingDoctor.setScheduleInfo(doctorDetails.getScheduleInfo());
                    return ResponseEntity.ok(doctorRepository.save(existingDoctor));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // 5. Eliminar un doctor (DELETE)
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDoctor(@PathVariable Long id) {
        if (doctorRepository.existsById(id)) {
            doctorRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}