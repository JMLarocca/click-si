import { Component, output } from '@angular/core';

@Component({
  selector: 'app-v1-cta',
  templateUrl: './v1-cta.html',
  styleUrl: './v1-cta.css',
})
export class V1CtaComponent {
  readonly navigate = output<{ event: Event; id: string }>();
  protected onNavigate(event: Event, id: string): void { this.navigate.emit({ event, id }); }
}
