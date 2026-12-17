import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink],
  templateUrl: './home.page.html',
  styleUrl: './home.page.css',
})
export class HomePage {
  protected readonly versions = [
    {
      id: 'v1',
      label: 'Versión 1',
      title: 'Landing corporativa clara',
      description:
        'Propuesta sobria y profesional, enfocada en confianza, servicios y contacto directo. Base sólida para presentar la empresa.',
      path: '/v1',
      status: 'Lista',
      accent: 'teal',
    },
    {
      id: 'v2',
      label: 'Versión 2',
      title: 'Rediseño integral Click-SI',
      description:
        'Nueva propuesta institucional con la identidad roja de Click-SI, estética tecnológica moderna y secciones completas orientadas a conversión.',
      path: '/v2',
      status: 'Lista',
      accent: 'red',
    },
  ];
}
