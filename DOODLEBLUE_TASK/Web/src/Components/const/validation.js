export const BILLING_FORM_VALIDATION = {
  name: {
    required: "Name is required",
    minLength: {
      value: 2,
      message: "Name must be at least 2 characters"
    }
  },
  email: {
    required: "Email is required",
    pattern: {
      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      message: "Invalid email address format"
    }
  },
  phone: {
    required: "Phone number is required",
    pattern: {
      value: /^[0-9+\s-]{8,15}$/,
      message: "Invalid phone number format"
    }
  },
  securityCode: {
    required: "Security code is required",
    minLength: {
      value: 3,
      message: "Security code must be at least 3 digits"
    }
  },
  country: {
    required: "Select country"
  },
  city: {
    required: "Select city"
  },
 
  agreePolicy: {
    required: "You must agree to continue"
  }
};