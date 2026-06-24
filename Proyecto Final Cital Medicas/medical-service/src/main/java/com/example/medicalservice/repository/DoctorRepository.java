package com.example.medicalservice.repository;

import com.example.medicalservice.model.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DoctorRepository extends JpaRepository<Doctor, Long> {
    // Spring Data JPA crea los métodos findAll(), findById(), save(), delete() automáticamente.
    // Aquí podrías agregar consultas personalizadas más adelante.
}