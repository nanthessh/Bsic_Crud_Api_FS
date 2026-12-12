import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { CreateUserDto, UserDto } from '../../models/api.models';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="container">
      <div class="header-row">
        <div>
          <h2 style="margin-bottom: 4px;">User Management</h2>
          <span class="muted">Create standard users and reset passwords (Admin only)</span>
        </div>
        <button class="btn btn-primary" (click)="showCreate.set(!showCreate())">
          {{ showCreate() ? 'Close Form' : '+ Create User' }}
        </button>
      </div>

      @if (message()) {
        <div class="alert alert-success">{{ message() }}</div>
      }
      @if (error()) {
        <div class="alert alert-error">{{ error() }}</div>
      }

      @if (showCreate()) {
        <div class="card" style="margin-bottom: 20px;">
          <h3>Create Standard User</h3>
          <form (ngSubmit)="createUser()">
            <div class="grid-2">
              <div class="form-group">
                <label for="uName">Name</label>
                <input id="uName" name="name" required [(ngModel)]="newUser.name" />
              </div>
              <div class="form-group">
                <label for="uEmail">Email</label>
                <input id="uEmail" name="email" type="email" required [(ngModel)]="newUser.email" />
              </div>
              <div class="form-group">
                <label for="uPhone">Phone Number</label>
                <input id="uPhone" name="phoneNumber" required [(ngModel)]="newUser.phoneNumber" />
              </div>
              <div class="form-group">
                <label for="uPass">Temporary Password</label>
                <input id="uPass" name="tempPassword" type="password" required [(ngModel)]="newUser.tempPassword" />
              </div>
            </div>
            <button class="btn btn-primary" type="submit" [disabled]="saving()">
              {{ saving() ? 'Creating...' : 'Create User' }}
            </button>
          </form>
        </div>
      }

      @if (resetTarget()) {
        <div class="card" style="margin-bottom: 20px;">
          <h3>Reset Password for {{ resetTarget()!.name }}</h3>
          <form (ngSubmit)="submitResetPassword()" style="display: flex; gap: 10px; flex-wrap: wrap; align-items: end;">
            <div class="form-group" style="margin-bottom: 0; flex: 1; min-width: 220px;">
              <label for="newPwd">New Password</label>
              <input id="newPwd" name="newPwd" type="password" required [(ngModel)]="newPassword" />
            </div>
            <button class="btn btn-primary" type="submit" [disabled]="saving()">Save Password</button>
            <button class="btn btn-secondary" type="button" (click)="resetTarget.set(null)">Cancel</button>
          </form>
        </div>
      }

      <div class="card">
        @if (loading()) {
          <p class="muted">Loading users...</p>
        } @else if (users().length === 0) {
          <p class="muted">No standard users created yet.</p>
        } @else {
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                @for (u of users(); track u.id) {
                  <tr>
                    <td>{{ u.id }}</td>
                    <td><strong>{{ u.name }}</strong></td>
                    <td>{{ u.email }}</td>
                    <td>{{ u.phoneNumber }}</td>
                    <td><span class="badge badge-user">{{ u.role }}</span></td>
                    <td>
                      <button class="btn btn-secondary btn-sm" (click)="startReset(u)">
                        Reset Password
                      </button>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </div>
    </div>
  `
})
export class UsersComponent implements OnInit {
  private readonly auth = inject(AuthService);

  users = signal<UserDto[]>([]);
  loading = signal(false);
  saving = signal(false);
  showCreate = signal(false);
  resetTarget = signal<UserDto | null>(null);
  newPassword = '';
  error = signal('');
  message = signal('');

  newUser: CreateUserDto = { name: '', email: '', phoneNumber: '', tempPassword: '' };

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading.set(true);
    this.auth.getAllUsers().subscribe({
      next: (data) => {
        this.users.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.error.set('Failed to load users.');
      }
    });
  }

  createUser(): void {
    this.saving.set(true);
    this.error.set('');
    this.message.set('');

    this.auth.createUser(this.newUser).subscribe({
      next: () => {
        this.saving.set(false);
        this.showCreate.set(false);
        this.newUser = { name: '', email: '', phoneNumber: '', tempPassword: '' };
        this.message.set('User created successfully.');
        this.loadUsers();
      },
      error: (err) => {
        this.saving.set(false);
        this.error.set(typeof err.error === 'string' && err.error ? err.error : 'Failed to create user.');
      }
    });
  }

  startReset(user: UserDto): void {
    this.resetTarget.set(user);
    this.newPassword = '';
    this.message.set('');
    this.error.set('');
  }

  submitResetPassword(): void {
    const target = this.resetTarget();
    if (!target || !this.newPassword) return;

    this.saving.set(true);
    this.auth.resetPassword({ userId: target.id, newPassword: this.newPassword }).subscribe({
      next: () => {
        this.saving.set(false);
        this.resetTarget.set(null);
        this.newPassword = '';
        this.message.set(`Password reset for ${target.name}.`);
      },
      error: () => {
        this.saving.set(false);
        this.error.set('Failed to reset password.');
      }
    });
  }
}
