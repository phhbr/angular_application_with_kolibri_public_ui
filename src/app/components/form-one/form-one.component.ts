import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CustomValidators } from '../../validators/custom-validators';
import { CustomerFormData } from '../../models/form.model';

@Component({
  selector: 'app-form-one',
  templateUrl: './form-one.component.html',
  styleUrls: ['./form-one.component.css']
})
export class FormOneComponent implements OnInit {
  formOne!: FormGroup;
  submitted = false;
  formData: CustomerFormData | null = null;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm(): void {
    this.formOne = this.fb.group({
      firstName: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
        CustomValidators.nameValidator()
      ]],
      lastName: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
        CustomValidators.nameValidator()
      ]],
      invoiceStreet: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(100),
        CustomValidators.streetAddressValidator()
      ]],
      invoiceCity: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
        CustomValidators.cityValidator()
      ]],
      invoiceState: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50)
      ]],
      invoiceZipCode: ['', [
        Validators.required,
        CustomValidators.zipCodeValidator()
      ]],
      invoiceCountry: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50)
      ]],
      shippingStreet: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(100),
        CustomValidators.streetAddressValidator()
      ]],
      shippingCity: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
        CustomValidators.cityValidator()
      ]],
      shippingState: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50)
      ]],
      shippingZipCode: ['', [
        Validators.required,
        CustomValidators.zipCodeValidator()
      ]],
      shippingCountry: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50)
      ]]
    });
  }

  onSubmit(): void {
    this.submitted = true;
    
    // Mark all fields as touched to show validation errors
    Object.keys(this.formOne.controls).forEach(key => {
      this.formOne.get(key)?.markAsTouched();
    });

    if (this.formOne.valid) {
      this.formData = {
        firstName: this.formOne.value.firstName,
        lastName: this.formOne.value.lastName,
        invoiceAddress: {
          street: this.formOne.value.invoiceStreet,
          city: this.formOne.value.invoiceCity,
          state: this.formOne.value.invoiceState,
          zipCode: this.formOne.value.invoiceZipCode,
          country: this.formOne.value.invoiceCountry
        },
        shippingAddress: {
          street: this.formOne.value.shippingStreet,
          city: this.formOne.value.shippingCity,
          state: this.formOne.value.shippingState,
          zipCode: this.formOne.value.shippingZipCode,
          country: this.formOne.value.shippingCountry
        }
      };
      
      console.log('Form One submitted successfully:', this.formData);
      this.showSuccessMessage();
    } else {
      console.log('Form One has validation errors');
      this.showErrorMessage();
    }
  }

  onReset(): void {
    this.formOne.reset();
    this.submitted = false;
    this.formData = null;
  }

  private showSuccessMessage(): void {
    // In a real application, you would use a toast/notification service
    alert('Form 1 submitted successfully! Check the console for data.');
  }

  private showErrorMessage(): void {
    alert('Please correct the errors in the form before submitting.');
  }

  get f() {
    return this.formOne.controls;
  }
}
