import { Component, output } from '@angular/core';

@Component({
  selector: 'app-v1-hero',
  templateUrl: './v1-hero.html',
  styleUrl: './v1-hero.css',
})
export class V1HeroComponent {
  readonly navigate = output<{ event: Event; id: string }>();
  protected onNavigate(event: Event, id: string): void { this.navigate.emit({ event, id }); }
}
