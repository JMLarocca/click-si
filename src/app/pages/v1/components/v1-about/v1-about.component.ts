import { Component, input } from '@angular/core';

export interface V1Pillar { title: string; description: string; }

@Component({
  selector: 'app-v1-about',
  templateUrl: './v1-about.html',
  styleUrl: './v1-about.css',
})
export class V1AboutComponent {
  readonly pillars = input.required<V1Pillar[]>();
}
