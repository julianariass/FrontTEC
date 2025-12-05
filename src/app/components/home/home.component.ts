import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  menuOpen = false;

  noticias = [
    {
      titulo: 'Ceremonia del 50 Aniversario del TecNM',
      descripcion: 'Celebramos medio siglo de excelencia académica y compromiso con la educación superior tecnológica.',
      imagen: 'imagen2.jpg'
    },
    {
      titulo: 'Bienvenida al Nuevo Ciclo Escolar 2025',
      descripcion: 'Miles de estudiantes inician clases en los institutos del Tecnológico Nacional de México.',
      imagen: 'imagen1.jpg'
    },
    {
      titulo: 'Premio Nacional de Innovación',
      descripcion: 'Estudiantes del TecNM ganan primer lugar en innovación tecnológica a nivel nacional.',
      imagen: 'https://framework-gb.cdn.gob.mx/landing/img/logoheader.svg'
    }
  ];

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }
}
