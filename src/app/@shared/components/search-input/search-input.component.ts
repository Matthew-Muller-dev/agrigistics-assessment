import { Component, DestroyRef, EventEmitter, inject, input, Input, Output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { debounceTime, Subject } from 'rxjs';

@Component({
  selector: 'app-search-input',
  imports: [],
  templateUrl: './search-input.component.html',
  styleUrl: './search-input.component.scss',
})
export class SearchInputComponent { 
  private readonly destroyRef = inject(DestroyRef)
  placeholder = input('Search');
  debounceMs = input(300);

  @Output() search = new EventEmitter<string>();

  public readonly searchSubject = new Subject<string>();

  constructor() {
    this.searchSubject
      .pipe(
        debounceTime(this.debounceMs()),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(searchValue => {
        this.search.emit(searchValue);
      });
  }

  onInput(event: Event) {
    const target = event.target as HTMLInputElement;
    const searchValue = target.value;
    this.search.emit(searchValue);
  }
}
