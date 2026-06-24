import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth/services/auth';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="dashboard-content fade-in-up">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 class="fw-bolder text-dark mb-1 tracking-tight">Panel de Control</h3>
          <p class="text-muted mb-0 fs-7">Resumen general y métricas de la clínica</p>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card d-flex flex-column justify-content-center">
          <div class="d-flex align-items-center mb-2">
            <i class="bi bi-people text-primary me-2 fs-5 opacity-75"></i>
            <h4 class="text-muted fw-semibold small text-uppercase letter-spacing-1 mb-0">Total Doctores</h4>
          </div>
          <h2 class="display-5 fw-bolder text-dark mb-0">12</h2>
        </div>
        <div class="kpi-card d-flex flex-column justify-content-center">
          <div class="d-flex align-items-center mb-2">
            <i class="bi bi-calendar-event text-warning me-2 fs-5 opacity-75"></i>
            <h4 class="text-muted fw-semibold small text-uppercase letter-spacing-1 mb-0">Citas Pendientes</h4>
          </div>
          <h2 class="display-5 fw-bolder text-dark mb-0">5</h2>
        </div>
        <div class="kpi-card d-flex flex-column justify-content-center">
          <div class="d-flex align-items-center mb-2">
            <i class="bi bi-person-check text-success me-2 fs-5 opacity-75"></i>
            <h4 class="text-muted fw-semibold small text-uppercase letter-spacing-1 mb-0">Pacientes Atendidos</h4>
          </div>
          <h2 class="display-5 fw-bolder text-dark mb-0">124</h2>
        </div>
      </div>

      <div class="quick-actions-panel mt-5">
        <h5 class="fw-bold text-dark mb-4 tracking-tight">Accesos Rápidos</h5>
        <div class="actions-wrapper d-flex gap-3 flex-wrap">
           <button routerLink="/appointments" class="btn btn-white bg-white border border-light shadow-sm px-4 py-4 d-flex flex-column align-items-center justify-content-center action-btn rounded-4 text-decoration-none">
             <div class="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center mb-3" style="width: 56px; height: 56px;">
               <i class="bi bi-calendar-check fs-3"></i>
             </div>
             <span class="fw-bold text-dark mb-1">Mis Citas</span>
             <span class="text-muted small">Gestionar agenda</span>
           </button>

           <button routerLink="/doctors" class="btn btn-white bg-white border border-light shadow-sm px-4 py-4 d-flex flex-column align-items-center justify-content-center action-btn rounded-4 text-decoration-none">
             <div class="bg-success bg-opacity-10 text-success rounded-circle d-flex align-items-center justify-content-center mb-3" style="width: 56px; height: 56px;">
               <i class="bi bi-person-badge fs-3"></i>
             </div>
             <span class="fw-bold text-dark mb-1">Ver Doctores</span>
             <span class="text-muted small">Personal médico</span>
           </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-content {
      padding: 0;
      background-color: transparent;
      min-height: calc(100vh - 100px);
    }
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }
    .kpi-card {
      background: white;
      padding: 1.75rem;
      border-radius: 16px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.03);
      border: 1px solid rgba(0,0,0,0.05);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    .kpi-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 25px rgba(0,0,0,0.06);
    }
    .action-btn {
      transition: all 0.3s ease;
      min-width: 180px;
    }
    .action-btn:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 20px rgba(0,0,0,0.06) !important;
      border-color: #e9ecef !important;
    }
  `]
})
export class DashboardComponent {
  constructor(private authService: AuthService) {}

  onLogout() {
    this.authService.logout();
  }
}
