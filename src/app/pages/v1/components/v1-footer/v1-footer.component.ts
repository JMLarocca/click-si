import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-v1-footer',
  templateUrl: './v1-footer.html',
  styleUrl: './v1-footer.css',
})
export class V1FooterComponent {
  readonly year = input.required<number>();
  readonly navigate = output<{ event: Event; id: string }>();
  protected onNavigate(event: Event, id: string): void { this.navigate.emit({ event, id }); }
}
