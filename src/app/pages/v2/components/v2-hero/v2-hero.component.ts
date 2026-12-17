import { Component, output } from '@angular/core';

@Component({
  selector: 'app-v2-hero',
  templateUrl: './v2-hero.html',
  styleUrl: './v2-hero.scss',
})
export class V2HeroComponent {
  readonly navigate = output<{ event: Event; id: string }>();

  protected onNavigate(event: Event, id: string): void {
    this.navigate.emit({ event, id });
  }
}
