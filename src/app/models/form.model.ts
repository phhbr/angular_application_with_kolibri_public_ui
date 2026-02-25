export interface CustomerFormData {
  firstName: string;
  lastName: string;
  invoiceAddress: AddressData;
  shippingAddress: AddressData;
  sameAsInvoice?: boolean;
}

export interface AddressData {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface ValidationError {
  field: string;
  message: string;
}
