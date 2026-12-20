import { Component, computed, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-counter',
  styleUrl: './counter.css',
  templateUrl: './counter.html',
})
export class Counter {
  readonly stepValue = 10;
  readonly counter = signal<number>(0);
  readonly square = computed(() => this.counter() ** 2);

  inc(): void {
    this.counter.update((c) => c + 1);
  }

  dec(): void {
    if (this.counter() > 0) {
      this.counter.update((c) => c - 1);
    }
  }

  incBy(step: number = this.stepValue): void {
    this.counter.update((c) => c + step);
  }

  reset(): void {
    this.counter.set(0);
  }
}
