import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  styles: [`
    .auth-wrapper {
      max-width: 600px;
      margin: 3rem auto;
    }
    .auth-card {
      padding: 3rem;
      border-color: var(--border-glow);
      box-shadow: var(--shadow-glow);
    }
    h2 {
      font-size: 3rem;
      text-align: center;
      margin-bottom: 0.4rem;
      background: linear-gradient(90deg, #fff, #d8b4fe);
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .subtitle {
      text-align: center;
      color: var(--text-secondary);
      font-size: 1.05rem;
      margin-bottom: 2rem;
    }
    .auth-card .input-group label {
      font-size: 1rem;
    }
    .auth-card input {
      padding: 1rem 1.2rem;
      font-size: 1.05rem;
    }
    /* Mantiene el fondo morado oscuro cuando el navegador autocompleta correo/contraseña */
    .auth-card input:-webkit-autofill,
    .auth-card input:-webkit-autofill:hover,
    .auth-card input:-webkit-autofill:focus {
      -webkit-text-fill-color: #f5f0ff;
      -webkit-box-shadow: 0 0 0 1000px #120828 inset;
      transition: background-color 5000s ease-in-out 0s;
    }
    .submit-btn {
      width: 100%;
      padding: 1rem;
      font-size: 1.1rem;
      margin-top: 0.5rem;
    }
    .switch-btn {
      width: 100%;
      margin-top: 1.35rem;
      background: transparent;
      border: none;
      color: var(--purple-neon);
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
    }
    .switch-btn:hover {
      text-decoration: underline;
    }
  `],
  template: `
    <div class="auth-wrapper">
      <div class="card auth-card">
        <h2>{{ isRegister() ? 'Únete al Club' : 'Bienvenido de Vuelta' }}</h2>
        <p class="subtitle">
          {{ isRegister() ? 'Crea tu cuenta en TheBestRock' : 'Inicia sesión para completar tus compras' }}
        </p>

        @if (error()) {
          <div class="error-banner">{{ error() }}</div>
        }

        @if (isRegister()) {
          <div class="input-group">
            <label>Nombre completo</label>
            <input [(ngModel)]="name" placeholder="Ej. Josué López" />
          </div>
        }

        <div class="input-group">
          <label>Correo electrónico</label>
          <input [(ngModel)]="email" type="email" placeholder="rock@correo.com" />
        </div>

        <div class="input-group">
          <label>Contraseña</label>
          <input [(ngModel)]="password" type="password" placeholder="Mínimo 6 caracteres" />
        </div>

        <button class="btn btn-primary submit-btn" (click)="submit()">
          {{ isRegister() ? 'Crear cuenta' : 'Entrar a la tienda' }}
        </button>

        <button class="switch-btn" (click)="isRegister.set(!isRegister()); error.set('')">
          {{ isRegister() ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate aquí' }}
        </button>
      </div>
    </div>
  `,
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  isRegister = signal(false);
  name = '';
  email = '';
  password = '';
  error = signal('');

  submit() {
    this.error.set('');
    const req = this.isRegister()
      ? this.auth.register(this.name, this.email, this.password)
      : this.auth.login(this.email, this.password);

    req.subscribe({
      next: () => this.router.navigate(['/']),
      error: (err) => {
        const msg = err.error?.message;
        this.error.set(Array.isArray(msg) ? msg.join(', ') : (msg || 'Credenciales inválidas'));
      },
    });
  }
}
