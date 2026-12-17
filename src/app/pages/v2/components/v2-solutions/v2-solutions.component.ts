import { Component, input } from '@angular/core';

export interface V2SolutionItem {
  title: string;
  description: string;
}

export interface V2StepItem {
  number: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-v2-solutions',
  templateUrl: './v2-solutions.html',
  styleUrl: './v2-solutions.scss',
})
export class V2SolutionsComponent {
  readonly solutions = input.required<V2SolutionItem[]>();
  readonly steps = input.required<V2StepItem[]>();
}
