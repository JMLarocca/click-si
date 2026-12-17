import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { V2NavItem } from '../v2-header/v2-header.component';

@Component({
  selector: 'app-v2-footer',
  imports: [RouterLink],
  templateUrl: './v2-footer.html',
  styleUrl: './v2-footer.scss',
})
export class V2FooterComponent {
  readonly navItems = input.required<V2NavItem[]>();
  readonly year = input.required<number>();
  readonly navigate = output<{ event: Event; id: string }>();

  protected onNavigate(event: Event, id: string): void {
    this.navigate.emit({ event, id });
  }
}
