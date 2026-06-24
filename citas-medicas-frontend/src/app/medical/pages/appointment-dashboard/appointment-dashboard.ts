import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AppointmentService } from '../../services/appointment';
import { DoctorService } from '../../services/doctor';
import { Doctor } from '../../models/doctor';
import { Appointment } from '../../models/appointment';
import { finalize } from 'rxjs';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../auth/services/auth';

@Component({
  selector: 'app-appointment-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './appointment-dashboard.html',
  styleUrl: './appointment-dashboard.css'
})
export class AppointmentDashboardComponent implements OnInit {
  appointmentForm: FormGroup;
  doctors: Doctor[] = [];
  appointments: Appointment[] = [];
  isLoading = false;
  username: string | null = null;
  activeTab: string = 'CONFIRMED';
  
  // Hardcodeado temporalmente según requerimiento para el backend
  private readonly PATIENT_ID = 1;

  constructor(
    private fb: FormBuilder,
    private appointmentService: AppointmentService,
    private doctorService: DoctorService,
    private cdr: ChangeDetectorRef,
    private authService: AuthService
  ) {
    this.appointmentForm = this.fb.group({
      doctorId: ['', Validators.required],
      appointmentDate: ['', Validators.required],
      appointmentTime: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.username = this.authService.getUsername();
    this.loadInitialData();
  }

  loadInitialData(): void {
    this.isLoading = true;
    // Cargamos doctores y citas en paralelo
    this.doctorService.getDoctors().subscribe({
      next: (data) => {
        this.doctors = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar doctores', err);
        this.cdr.detectChanges();
      }
    });

    this.loadAppointments();
  }

  loadAppointments(): void {
    this.isLoading = true;
    this.appointmentService.getPatientAppointments(this.PATIENT_ID)
      .pipe(finalize(() => {
        this.isLoading = false;
        this.cdr.detectChanges();
      }))
      .subscribe({
        next: (data) => this.appointments = data,
        error: (err) => console.error('Error al cargar citas', err)
      });
  }

  onSubmit(): void {
    if (this.appointmentForm.invalid) return;

    this.isLoading = true;
    const newAppointment: Appointment = {
      ...this.appointmentForm.value,
      patientId: this.PATIENT_ID,
      doctorId: Number(this.appointmentForm.value.doctorId)
    };

    this.appointmentService.createAppointment(newAppointment)
      .pipe(finalize(() => {
        this.isLoading = false;
        this.cdr.detectChanges();
      }))
      .subscribe({
        next: () => {
          alert('¡Cita agendada con éxito!');
          this.appointmentForm.reset();
          this.loadAppointments();
        },
        error: (err) => {
          if (err.status === 404) {
            alert('El doctor no existe.');
          } else if (err.status === 503) {
            alert('El servicio médico no está disponible.');
          } else {
            alert('Error al agendar la cita. Inténtalo de nuevo.');
          }
        }
      });
  }

  cancelAppointment(id: number): void {
    if (confirm('¿Estás seguro de que deseas cancelar esta cita?')) {
      this.isLoading = true;
      this.appointmentService.cancelAppointment(id)
        .pipe(finalize(() => {
          this.isLoading = false;
          this.cdr.detectChanges();
        }))
        .subscribe({
          next: () => {
            alert('Cita cancelada.');
            this.loadAppointments();
          },
          error: (err) => alert('Error al cancelar la cita.')
        });
    }
  }

  getDoctorName(doctorId: number): string {
    const doctor = this.doctors.find(d => d.id === doctorId);
    return doctor ? doctor.name : `Doctor #${doctorId}`;
  }

  changeTab(status: string) {
    this.activeTab = status;
  }

  get filteredAppointments() {
    return this.appointments.filter(appt => appt.status === this.activeTab);
  }
}
