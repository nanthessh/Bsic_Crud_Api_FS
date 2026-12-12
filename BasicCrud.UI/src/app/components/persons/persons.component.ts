import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PersonService } from '../../services/person.service';
import { AuthService } from '../../services/auth.service';
import { PersonDto } from '../../models/api.models';

@Component({
  selector: 'app-persons',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="container">
      <div class="header-row">
        <div>
          <h2 style="margin-bottom: 4px;">Persons Directory</h2>
          <span class="muted">
            @if (auth.isAdmin()) {
              Full CRUD access (Admin)
            } @else {
              Read-only access (User)
            }
          </span>
        </div>

        @if (auth.isAdmin()) {
          <button class="btn btn-primary" (click)="openCreate()">
            + Add Person
          </button>
        }
      </div>

      @if (message()) {
        <div class="alert alert-success">{{ message() }}</div>
      }
      @if (error()) {
        <div class="alert alert-error">{{ error() }}</div>
      }

      @if (showForm() && auth.isAdmin()) {
        <div class="card" style="margin-bottom: 20px;">
          <h3>{{ isEditing() ? 'Edit Person' : 'Add New Person' }}</h3>
          <form (ngSubmit)="savePerson()">
            <div class="grid-2">
              <div class="form-group">
                <label for="pName">Name</label>
                <input id="pName" name="name" required [(ngModel)]="form.name" />
              </div>
              <div class="form-group">
                <label for="pEmail">Email</label>
                <input id="pEmail" name="email" type="email" required [(ngModel)]="form.email" />
              </div>
              <div class="form-group">
                <label for="pPhone">Phone Number</label>
                <input id="pPhone" name="phoneNumber" required [(ngModel)]="form.phoneNumber" />
              </div>
              <div class="form-group">
                <label for="pAddress">Address</label>
                <input id="pAddress" name="address" required [(ngModel)]="form.address" />
              </div>
            </div>

            <div style="display: flex; gap: 10px; margin-top: 8px;">
              <button class="btn btn-primary" type="submit" [disabled]="saving()">
                {{ saving() ? 'Saving...' : (isEditing() ? 'Update' : 'Create') }}
              </button>
              <button class="btn btn-secondary" type="button" (click)="cancelForm()">
                Cancel
              </button>
            </div>
          </form>
        </div>
      }

      <div class="card">
        <div class="form-group" style="max-width: 320px; margin-bottom: 16px;">
          <input
            type="search"
            [ngModel]="searchTerm()"
            (ngModelChange)="searchTerm.set($event)"
            placeholder="Search by name, email, or phone..."
          />
        </div>

        @if (loading()) {
          <p class="muted">Loading persons...</p>
        } @else if (filteredPersons().length === 0) {
          <p class="muted">No persons found.</p>
        } @else {
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Address</th>
                  @if (auth.isAdmin()) {
                    <th>Actions</th>
                  }
                </tr>
              </thead>
              <tbody>
                @for (p of filteredPersons(); track p.id) {
                  <tr>
                    <td>{{ p.id }}</td>
                    <td><strong>{{ p.name }}</strong></td>
                    <td>{{ p.email }}</td>
                    <td>{{ p.phoneNumber }}</td>
                    <td>{{ p.address }}</td>
                    @if (auth.isAdmin()) {
                      <td class="actions-cell">
                        <button class="btn btn-secondary btn-sm" (click)="openEdit(p)">
                          Edit
                        </button>
                        <button class="btn btn-danger btn-sm" (click)="deletePerson(p)">
                          Delete
                        </button>
                      </td>
                    }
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
export class PersonsComponent implements OnInit {
  readonly auth = inject(AuthService);
  private readonly personService = inject(PersonService);

  persons = signal<PersonDto[]>([]);
  searchTerm = signal('');
  loading = signal(false);
  saving = signal(false);
  showForm = signal(false);
  isEditing = signal(false);
  error = signal('');
  message = signal('');

  form: PersonDto = this.emptyForm();

  filteredPersons = computed(() => {
    const q = this.searchTerm().trim().toLowerCase();
    if (!q) return this.persons();
    return this.persons().filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q) ||
        p.phoneNumber.toLowerCase().includes(q)
    );
  });

  ngOnInit(): void {
    this.loadPersons();
  }

  loadPersons(): void {
    this.loading.set(true);
    this.error.set('');
    this.personService.getAll().subscribe({
      next: (data) => {
        this.persons.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.error.set('Failed to load persons. Make sure the API and SQL Server are running.');
      }
    });
  }

  openCreate(): void {
    this.form = this.emptyForm();
    this.isEditing.set(false);
    this.showForm.set(true);
    this.message.set('');
    this.error.set('');
  }

  openEdit(person: PersonDto): void {
    this.form = { ...person };
    this.isEditing.set(true);
    this.showForm.set(true);
    this.message.set('');
    this.error.set('');
  }

  cancelForm(): void {
    this.showForm.set(false);
    this.form = this.emptyForm();
  }

  savePerson(): void {
    this.saving.set(true);
    this.error.set('');
    this.message.set('');

    if (this.isEditing()) {
      this.personService.update(this.form.id, this.form).subscribe({
        next: () => {
          this.saving.set(false);
          this.showForm.set(false);
          this.message.set('Person updated successfully.');
          this.loadPersons();
        },
        error: () => {
          this.saving.set(false);
          this.error.set('Failed to update person.');
        }
      });
    } else {
      this.personService.create(this.form).subscribe({
        next: () => {
          this.saving.set(false);
          this.showForm.set(false);
          this.message.set('Person created successfully.');
          this.loadPersons();
        },
        error: () => {
          this.saving.set(false);
          this.error.set('Failed to create person.');
        }
      });
    }
  }

  deletePerson(person: PersonDto): void {
    if (!confirm(`Delete ${person.name}?`)) return;
    this.error.set('');
    this.message.set('');

    this.personService.delete(person.id).subscribe({
      next: () => {
        this.message.set('Person deleted.');
        this.loadPersons();
      },
      error: () => {
        this.error.set('Failed to delete person.');
      }
    });
  }

  private emptyForm(): PersonDto {
    return { id: 0, name: '', email: '', phoneNumber: '', address: '' };
  }
}
