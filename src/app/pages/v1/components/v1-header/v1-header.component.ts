import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-v1-header',
  templateUrl: './v1-header.html',
  styleUrl: './v1-header.css',
})
export class V1HeaderComponent {
  readonly activeSection = input.required<string>();
  readonly scrolled = input.required<boolean>();
  readonly menuOpen = input.required<boolean>();
  readonly navigate = output<{ event: Event; id: string }>();
  readonly menuToggle = output<void>();

  protected onNavigate(event: Event, id: string): void {
    this.navigate.emit({ event, id });
  }
}
