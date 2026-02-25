import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class CustomValidators {
  /**
   * Validates that a string contains only letters, spaces, hyphens, and apostrophes
   */
  static nameValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      const namePattern = /^[a-zA-ZÀ-ÿ\s'-]+$/;
      const valid = namePattern.test(control.value);
      return valid ? null : { invalidName: { value: control.value } };
    };
  }

  /**
   * Validates ZIP code format (supports various formats)
   */
  static zipCodeValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      // Supports US (12345 or 12345-6789), UK (SW1A 1AA), and general formats
      const zipPattern = /^[A-Z0-9]{3,10}([\s-][A-Z0-9]{3,4})?$/i;
      const valid = zipPattern.test(control.value);
      return valid ? null : { invalidZipCode: { value: control.value } };
    };
  }

  /**
   * Validates street address
   */
  static streetAddressValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      // Must contain at least one number and one letter
      const hasNumber = /\d/.test(control.value);
      const hasLetter = /[a-zA-Z]/.test(control.value);
      const valid = hasNumber && hasLetter && control.value.length >= 5;
      return valid ? null : { invalidStreetAddress: { value: control.value } };
    };
  }

  /**
   * Validates city name
   */
  static cityValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      const cityPattern = /^[a-zA-ZÀ-ÿ\s'-]+$/;
      const valid = cityPattern.test(control.value) && control.value.length >= 2;
      return valid ? null : { invalidCity: { value: control.value } };
    };
  }
}
