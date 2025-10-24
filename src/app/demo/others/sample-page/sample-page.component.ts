/* eslint-disable @typescript-eslint/no-explicit-any */
// angular import
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

// project import

@Component({
  selector: 'app-sample-page',
  imports: [CommonModule],
  templateUrl: './sample-page.component.html',
  styleUrls: ['./sample-page.component.scss']
})
export class SamplePageComponent {
    categories = signal<any>([]);

}
