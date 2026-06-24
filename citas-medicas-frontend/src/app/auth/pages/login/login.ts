import { Component } from '@angular/core';
// Importamos FormsModule para poder leer los inputs del HTML
import { FormsModule } from '@angular/forms'; 
import { Router, RouterModule } from '@angular/router';
import { AuthService, AuthRequest } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule], // Añadimos RouterModule
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  // Estas variables guardarán lo que el usuario escriba
  credentials: AuthRequest = {
    username: '',
    password: ''
  };

  // Inyectamos nuestro servicio y el Router
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    console.log('Enviando datos al backend...', this.credentials);
    
    this.authService.login(this.credentials).subscribe({
      next: (response) => {
        console.log('¡Login exitoso! Token guardado.');
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        console.error('Error al iniciar sesión', err);
        alert('Credenciales incorrectas');
      }
    });
  }
}