import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-search-field',
  standalone: true,
  imports: [MatFormField, ReactiveFormsModule, MatInput, MatLabel],
  templateUrl: './search-field.component.html',
  styleUrl: './search-field.component.scss',
})
export class SearchFieldComponent implements OnInit, OnChanges {
  @Input() searchTermInitial: string | null = '';
  @Input() disabled: boolean = true;
  @Output() searchChange = new EventEmitter<string>();

  searchControl = new FormControl({ value: '', disabled: this.disabled });

  ngOnInit(): void {
    this.subscribeToChanges();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['disabled']) {
      if (this.disabled) this.searchControl.disable({ emitEvent: false });
      else this.searchControl.enable({ emitEvent: false });
    }
    if (changes['searchTermInitial']) {
      if (this.searchTermInitial) this.searchControl.setValue(this.searchTermInitial);
    }
  }

  subscribeToChanges() {
    this.searchControl.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((value) => this.searchChange.emit(value ?? ''));
  }
}
