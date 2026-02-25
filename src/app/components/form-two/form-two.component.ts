import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CustomValidators } from '../../validators/custom-validators';
import { CustomerFormData } from '../../models/form.model';

@Component({
  selector: 'app-form-two',
  templateUrl: './form-two.component.html',
  styleUrls: ['./form-two.component.css']
})
export class FormTwoComponent implements OnInit {
  formTwo!: FormGroup;
  submitted = false;
  formData: CustomerFormData | null = null;
  sameAsInvoice = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm(): void {
    this.formTwo = this.fb.group({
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

  onSameAsInvoiceChange(event: any): void {
    this.sameAsInvoice = event.target.checked;
    
    if (this.sameAsInvoice) {
      // Copy invoice address to shipping address
      this.formTwo.patchValue({
        shippingStreet: this.formTwo.value.invoiceStreet,
        shippingCity: this.formTwo.value.invoiceCity,
        shippingState: this.formTwo.value.invoiceState,
        shippingZipCode: this.formTwo.value.invoiceZipCode,
        shippingCountry: this.formTwo.value.invoiceCountry
      });
      
      // Disable shipping address fields
      this.formTwo.get('shippingStreet')?.disable();
      this.formTwo.get('shippingCity')?.disable();
      this.formTwo.get('shippingState')?.disable();
      this.formTwo.get('shippingZipCode')?.disable();
      this.formTwo.get('shippingCountry')?.disable();
    } else {
      // Enable shipping address fields
      this.formTwo.get('shippingStreet')?.enable();
      this.formTwo.get('shippingCity')?.enable();
      this.formTwo.get('shippingState')?.enable();
      this.formTwo.get('shippingZipCode')?.enable();
      this.formTwo.get('shippingCountry')?.enable();
    }
  }

  onSubmit(): void {
    this.submitted = true;
    
    // Mark all fields as touched to show validation errors
    Object.keys(this.formTwo.controls).forEach(key => {
      this.formTwo.get(key)?.markAsTouched();
    });

    if (this.formTwo.valid) {
      this.formData = {
        firstName: this.formTwo.value.firstName,
        lastName: this.formTwo.value.lastName,
        invoiceAddress: {
          street: this.formTwo.value.invoiceStreet,
          city: this.formTwo.value.invoiceCity,
          state: this.formTwo.value.invoiceState,
          zipCode: this.formTwo.value.invoiceZipCode,
          country: this.formTwo.value.invoiceCountry
        },
        shippingAddress: {
          street: this.formTwo.value.shippingStreet || this.formTwo.get('shippingStreet')?.value,
          city: this.formTwo.value.shippingCity || this.formTwo.get('shippingCity')?.value,
          state: this.formTwo.value.shippingState || this.formTwo.get('shippingState')?.value,
          zipCode: this.formTwo.value.shippingZipCode || this.formTwo.get('shippingZipCode')?.value,
          country: this.formTwo.value.shippingCountry || this.formTwo.get('shippingCountry')?.value
        },
        sameAsInvoice: this.sameAsInvoice
      };
      
      console.log('Form Two submitted successfully:', this.formData);
      this.showSuccessMessage();
    } else {
      console.log('Form Two has validation errors');
      this.showErrorMessage();
    }
  }

  onReset(): void {
    this.formTwo.reset();
    this.submitted = false;
    this.formData = null;
    this.sameAsInvoice = false;
    
    // Re-enable all shipping fields
    this.formTwo.get('shippingStreet')?.enable();
    this.formTwo.get('shippingCity')?.enable();
    this.formTwo.get('shippingState')?.enable();
    this.formTwo.get('shippingZipCode')?.enable();
    this.formTwo.get('shippingCountry')?.enable();
  }

  private showSuccessMessage(): void {
    alert('Form 2 submitted successfully! Check the console for data.');
  }

  private showErrorMessage(): void {
    alert('Please correct the errors in the form before submitting.');
  }

  get f() {
    return this.formTwo.controls;
  }
}
