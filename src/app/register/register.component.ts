import { Component, inject, ChangeDetectorRef } from '@angular/core'; // 1. Agregamos ChangeDetectorRef
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  
  private apiService = inject(ApiService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef); // 2. Lo inyectamos aquí

  // Datos del formulario
  username = '';
  email = '';
  password = '';
  verificationCode = '';

  // Control de estado
  step = 1; // 1: Datos, 2: Código de verificación
  isLoading = false;
  errorMessage = '';

  onRegister() {
    if (!this.username || !this.email || !this.password) {
      this.errorMessage = 'Datos incompletos';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.apiService.register({
      username: this.username,
      email: this.email,
      password: this.password
    }).subscribe({
      next: (res) => {
        console.log('Respuesta recibida:', res);
        this.isLoading = false;
        this.step = 2; 
        
        // 3. Forzamos a Angular a detectar que el step cambió
        this.cdr.detectChanges(); 
      },
      error: (err) => {
        console.error('Error capturado:', err);
        this.isLoading = false;
        
        // Si el status es de éxito pero entró por error (problema de formato JSON)
        if (err.status === 200 || err.status === 201) {
          this.step = 2;
          this.cdr.detectChanges(); // También forzamos aquí por si acaso
        } else {
          this.errorMessage = 'Error: ' + (err.error?.message || 'El usuario ya existe');
          this.cdr.detectChanges();
        }
      },
      complete: () => {
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  confirmCode() {
  if (!this.verificationCode) {
    this.errorMessage = 'Por favor, ingresa el código.';
    return;
  }

  this.isLoading = true;
  this.errorMessage = '';

  console.log('Enviando verificación para:', this.email, 'con código:', this.verificationCode);

  this.apiService.verifyCode({
    email: this.email,
    code: this.verificationCode
  }).subscribe({
    next: (res) => {
      console.log('¡Verificación exitosa!', res);
      this.isLoading = false;
      
      // Guardamos los datos para el Navbar
      localStorage.setItem('username', this.username);
      localStorage.setItem('token', res.token || 'token_valido'); 
      
      // Redirección forzada al Home
      window.location.href = '/'; 
    },
    error: (err) => {
      this.isLoading = false; // ¡Esto quita el "VERIFICANDO..."!
      console.error('Error en verificación:', err);
      
      // Si Django manda un error, lo mostramos
      this.errorMessage = err.error?.message || 'Código incorrecto. Intenta de nuevo.';
      this.cdr.detectChanges(); // Forzamos a que aparezca el mensaje rojo
    }
  });
}
}