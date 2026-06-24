import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DoctorService } from '../../services/doctor';
import { Doctor } from '../../models/doctor';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-doctor-list',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './doctor-list.html',
  styleUrl: './doctor-list.css'
})
export class DoctorListComponent implements OnInit {
  doctors: Doctor[] = [];
  isLoading = true;
  errorMessage = '';
  
  doctorForm: FormGroup;
  showForm = false;
  isEditing = false;
  selectedDoctorId: number | null = null;

  constructor(
    private doctorService: DoctorService,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef
  ) {
    this.doctorForm = this.fb.group({
      name: ['', Validators.required],
      specialty: ['', Validators.required],
      scheduleInfo: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadDoctors();
  }

  loadDoctors(): void {
    this.isLoading = true;
    this.errorMessage = ''; // Limpiamos errores previos
    this.doctorService.getDoctors()
      .pipe(finalize(() => {
        this.isLoading = false;
        this.cdr.detectChanges();
      }))
      .subscribe({
        next: (data) => {
          this.doctors = data;
        },
        error: (err) => {
          console.error('Error al cargar doctores', err);
          this.errorMessage = 'No se pudo cargar la lista de doctores.';
        }
      });
  }

  toggleForm() {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.resetForm();
    }
  }

  resetForm() {
    this.doctorForm.reset();
    this.isEditing = false;
    this.selectedDoctorId = null;
  }

  onSubmit() {
    if (this.doctorForm.invalid) return;

    const doctorData = this.doctorForm.value;
    this.isLoading = true;

    if (this.isEditing && this.selectedDoctorId) {
      this.doctorService.updateDoctor(this.selectedDoctorId, doctorData)
        .pipe(finalize(() => {
          this.isLoading = false;
          this.cdr.detectChanges();
        }))
        .subscribe({
          next: () => {
            alert('Doctor actualizado con éxito');
            this.afterSubmit();
          },
          error: (err) => alert('Error al actualizar doctor')
        });
    } else {
      this.doctorService.createDoctor(doctorData)
        .pipe(finalize(() => {
          this.isLoading = false;
          this.cdr.detectChanges();
        }))
        .subscribe({
          next: () => {
            alert('Doctor creado con éxito');
            this.afterSubmit();
          },
          error: (err) => alert('Error al crear doctor')
        });
    }
  }

  private afterSubmit() {
    this.loadDoctors();
    this.showForm = false;
    this.resetForm();
  }

  editDoctor(doctor: Doctor) {
    this.isEditing = true;
    this.selectedDoctorId = doctor.id;
    this.doctorForm.patchValue({
      name: doctor.name,
      specialty: doctor.specialty,
      scheduleInfo: doctor.scheduleInfo
    });
    this.showForm = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  deleteDoctor(id: number) {
    if (confirm('¿Estás seguro de que deseas eliminar este doctor?')) {
      this.isLoading = true;
      this.doctorService.deleteDoctor(id)
        .pipe(finalize(() => {
          this.isLoading = false;
          this.cdr.detectChanges();
        }))
        .subscribe({
          next: () => {
            alert('Doctor eliminado');
            this.loadDoctors();
          },
          error: (err) => alert('Error al eliminar doctor')
        });
    }
  }
}
