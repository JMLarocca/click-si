import { Component, output } from '@angular/core';

@Component({
  selector: 'app-v2-cta',
  templateUrl: './v2-cta.html',
  styleUrl: './v2-cta.scss',
})
export class V2CtaComponent {
  readonly navigate = output<{ event: Event; id: string }>();

  protected onNavigate(event: Event, id: string): void {
    this.navigate.emit({ event, id });
  }
}
