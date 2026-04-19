import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  username = '';
  password = '';
  showPassword = false;
  isLoading = false;
  errorMessage = '';

  brandGames = [
    { name: 'LEAGUE OF LEGENDS', color: '#C89B3C' },
    { name: 'VALORANT', color: '#FF4655' },
    { name: 'TEAMFIGHT TACTICS', color: '#9B59B6' },
    { name: 'WILD RIFT', color: '#2ECC71' },
    { name: 'LEGENDS OF RUNETERRA', color: '#D4AF37' },
  ];

  constructor(private router: Router, private apiService: ApiService) {}

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  // login.component.ts (ajuste en onLogin)
onLogin(): void {
  this.errorMessage = '';
  if (!this.username || !this.password) {
    this.errorMessage = 'Por favor ingresa tu usuario y contraseña.';
    return;
  }
  
  this.isLoading = true;

  // Llamada real al servicio
  this.apiService.login({
    username: this.username,
    password: this.password
  }).subscribe({
    next: (res: any) => {
      this.isLoading = false;
      // Guardamos el token que nos dará Django
      localStorage.setItem('token', res.access);
      this.router.navigate(['/']); // Redirigir al home de Riot
    },
    error: (err: any) => {
      this.isLoading = false;
      // Django suele devolver errores en err.error.detail
      this.errorMessage = 'Credenciales incorrectas o el servidor no responde.';
      console.error(err);
    }
  });
}

  goHome(): void {
    this.router.navigate(['/']);
  }
}