import { Component, input } from '@angular/core';

export interface V2ServiceItem {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-v2-services',
  templateUrl: './v2-services.html',
  styleUrl: './v2-services.scss',
})
export class V2ServicesComponent {
  readonly services = input.required<V2ServiceItem[]>();
}
