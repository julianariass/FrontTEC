import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { WorksService } from '../../services/tec.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  constructor(private router: Router, private worksService: WorksService) {}

  onRegister(event: Event) {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const id_works = Number((form.elements.namedItem('id_works') as HTMLInputElement).value);
    const emp_id = Number((form.elements.namedItem('emp_id') as HTMLInputElement).value);
    const store_id = Number((form.elements.namedItem('store_id') as HTMLInputElement).value);

    if (!id_works || !emp_id || !store_id) {
      alert('Por favor completa todos los campos.');
      return;
    }

    const newWork = { id_works, emp_id, store_id };

    this.worksService.addWork(newWork).subscribe({
      next: (res) => {
        alert('✅ Trabajo registrado correctamente');
        console.log('Respuesta del servidor:', res);
        this.router.navigate(['/list']); // redirige a la lista
      },
      error: (err) => {
        console.error('❌ Error al registrar trabajo:', err);
        alert('Hubo un error al registrar el trabajo.');
      }
    });
  }
}
