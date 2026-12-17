import { Component, input } from '@angular/core';

export interface V1Service { number: string; title: string; description: string; icon: string; }

@Component({
  selector: 'app-v1-services',
  templateUrl: './v1-services.html',
  styleUrl: './v1-services.css',
})
export class V1ServicesComponent {
  readonly services = input.required<V1Service[]>();
}
