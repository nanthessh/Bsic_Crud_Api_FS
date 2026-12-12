import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoginDto } from '../../models/api.models';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="auth-wrapper">
      <div class="card auth-card">
        <h2>Sign In</h2>
        <p class="muted" style="margin-bottom: 20px;">
          Sign in with your Admin or User account
        </p>

        @if (error()) {
          <div class="alert alert-error">{{ error() }}</div>
        }

        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              [(ngModel)]="form.email"
              placeholder="admin@example.com"
            />
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              required
              [(ngModel)]="form.password"
              placeholder="••••••••"
            />
          </div>

          <button class="btn btn-primary btn-block" type="submit" [disabled]="loading()">
            {{ loading() ? 'Signing in...' : 'Sign In' }}
          </button>
        </form>

        <p class="muted text-center" style="margin-top: 18px; margin-bottom: 0;">
          Need an admin account? <a routerLink="/signup">Register Admin</a>
        </p>
      </div>
    </div>
  `
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  form: LoginDto = { email: '', password: '' };
  loading = signal(false);
  error = signal('');

  onSubmit(): void {
    this.error.set('');
    this.loading.set(true);

    this.auth.login(this.form).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/persons']);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(
          typeof err.error === 'string' && err.error
            ? err.error
            : 'Invalid email or password.'
        );
      }
    });
  }
}
