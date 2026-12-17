import { Component, input, output } from '@angular/core';

export interface V2NavItem {
  label: string;
  id: string;
}

@Component({
  selector: 'app-v2-header',
  templateUrl: './v2-header.html',
  styleUrl: './v2-header.scss',
})
export class V2HeaderComponent {
  readonly navItems = input.required<V2NavItem[]>();
  readonly activeSection = input.required<string>();
  readonly scrolled = input.required<boolean>();
  readonly menuOpen = input.required<boolean>();

  readonly navigate = output<{ event: Event; id: string }>();
  readonly menuToggle = output<void>();

  protected onNavigate(event: Event, id: string): void {
    this.navigate.emit({ event, id });
  }
}
