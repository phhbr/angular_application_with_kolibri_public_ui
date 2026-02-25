import { Component, Input, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormControl } from '@angular/forms';

@Component({
  selector: 'app-form-field',
  templateUrl: './form-field.component.html',
  styleUrls: ['./form-field.component.css'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FormFieldComponent),
      multi: true
    }
  ]
})
export class FormFieldComponent implements ControlValueAccessor {
  @Input() label: string = '';
  @Input() id: string = '';
  @Input() placeholder: string = '';
  @Input() required: boolean = false;
  @Input() type: 'text' | 'tel' | 'search' | 'url' = 'text';
  @Input() hint: string = '';
  @Input() control: FormControl | null = null;

  value: string = '';
  disabled: boolean = false;
  touched: boolean = false;

  onChange: any = () => {};
  onTouched: any = () => {};

  writeValue(value: any): void {
    this.value = value || '';
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onInput(event: any): void {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.onChange(this.value);
  }

  onBlur(): void {
    this.touched = true;
    this.onTouched();
  }

  getErrorMessage(): string {
    if (!this.control || !this.control.errors || !this.touched) {
      return '';
    }

    const errors = this.control.errors;

    if (errors['required']) {
      return `${this.label} is required`;
    }
    if (errors['minlength']) {
      return `${this.label} must be at least ${errors['minlength'].requiredLength} characters`;
    }
    if (errors['maxlength']) {
      return `${this.label} must not exceed ${errors['maxlength'].requiredLength} characters`;
    }
    if (errors['invalidName']) {
      return `${this.label} can only contain letters, spaces, hyphens, and apostrophes`;
    }
    if (errors['invalidZipCode']) {
      return 'Please enter a valid ZIP/postal code';
    }
    if (errors['invalidStreetAddress']) {
      return 'Please enter a valid street address with number and street name';
    }
    if (errors['invalidCity']) {
      return 'Please enter a valid city name';
    }

    return 'Invalid input';
  }

  get showError(): boolean {
    return !!(this.control && this.control.invalid && this.touched);
  }
}
