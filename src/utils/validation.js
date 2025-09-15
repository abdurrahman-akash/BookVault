// Validation utility functions for form validation

/**
 * Email validation regex pattern
 */
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

/**
 * Strong password regex pattern
 * - At least 8 characters
 * - At least one lowercase letter
 * - At least one uppercase letter  
 * - At least one number
 */
const STRONG_PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

/**
 * Phone number regex pattern (supports various formats)
 */
const PHONE_REGEX = /^[\+]?[1-9][\d]{0,15}$/;

/**
 * URL validation regex pattern
 */
const URL_REGEX = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;

/**
 * Validation rules object
 */
export const validationRules = {
  // Required field validation
  required: (value, fieldName = 'This field') => {
    if (!value || (typeof value === 'string' && !value.trim())) {
      return `${fieldName} is required`;
    }
    return null;
  },

  // Email validation
  email: (value) => {
    if (!value) return null; // Allow empty if not required
    if (!EMAIL_REGEX.test(value)) {
      return 'Please enter a valid email address';
    }
    return null;
  },

  // Password validation
  password: (value, options = {}) => {
    const {
      minLength = 8,
      requireUppercase = true,
      requireLowercase = true,
      requireNumbers = true,
      requireSpecialChars = false
    } = options;

    if (!value) return null; // Allow empty if not required

    if (value.length < minLength) {
      return `Password must be at least ${minLength} characters long`;
    }

    const errors = [];
    
    if (requireUppercase && !/[A-Z]/.test(value)) {
      errors.push('one uppercase letter');
    }
    
    if (requireLowercase && !/[a-z]/.test(value)) {
      errors.push('one lowercase letter');
    }
    
    if (requireNumbers && !/\d/.test(value)) {
      errors.push('one number');
    }
    
    if (requireSpecialChars && !/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
      errors.push('one special character');
    }

    if (errors.length > 0) {
      return `Password must contain at least ${errors.join(', ')}`;
    }

    return null;
  },

  // Confirm password validation
  confirmPassword: (password, confirmPassword) => {
    if (!confirmPassword) return null; // Allow empty if not required
    if (password !== confirmPassword) {
      return 'Passwords do not match';
    }
    return null;
  },

  // Name validation
  name: (value, options = {}) => {
    const { minLength = 2, maxLength = 50 } = options;
    
    if (!value) return null; // Allow empty if not required

    const trimmedValue = value.trim();
    
    if (trimmedValue.length < minLength) {
      return `Name must be at least ${minLength} characters long`;
    }
    
    if (trimmedValue.length > maxLength) {
      return `Name must be no more than ${maxLength} characters long`;
    }
    
    if (!/^[a-zA-Z\s]+$/.test(trimmedValue)) {
      return 'Name can only contain letters and spaces';
    }
    
    return null;
  },

  // Phone number validation
  phone: (value) => {
    if (!value) return null; // Allow empty if not required
    if (!PHONE_REGEX.test(value.replace(/[\s\-\(\)]/g, ''))) {
      return 'Please enter a valid phone number';
    }
    return null;
  },

  // URL validation
  url: (value) => {
    if (!value) return null; // Allow empty if not required
    if (!URL_REGEX.test(value)) {
      return 'Please enter a valid URL';
    }
    return null;
  },

  // Age validation
  age: (value, options = {}) => {
    const { min = 0, max = 120 } = options;
    
    if (!value) return null; // Allow empty if not required
    
    const age = parseInt(value, 10);
    
    if (isNaN(age)) {
      return 'Please enter a valid age';
    }
    
    if (age < min) {
      return `Age must be at least ${min}`;
    }
    
    if (age > max) {
      return `Age must be no more than ${max}`;
    }
    
    return null;
  },

  // Date validation
  date: (value, options = {}) => {
    if (!value) return null; // Allow empty if not required
    
    const date = new Date(value);
    
    if (isNaN(date.getTime())) {
      return 'Please enter a valid date';
    }
    
    if (options.minDate && date < new Date(options.minDate)) {
      return `Date must be after ${options.minDate}`;
    }
    
    if (options.maxDate && date > new Date(options.maxDate)) {
      return `Date must be before ${options.maxDate}`;
    }
    
    return null;
  },

  // Custom length validation
  length: (value, options = {}) => {
    const { min, max, exact } = options;
    
    if (!value) return null; // Allow empty if not required
    
    const length = value.length;
    
    if (exact && length !== exact) {
      return `Must be exactly ${exact} characters long`;
    }
    
    if (min && length < min) {
      return `Must be at least ${min} characters long`;
    }
    
    if (max && length > max) {
      return `Must be no more than ${max} characters long`;
    }
    
    return null;
  },

  // Numeric validation
  numeric: (value, options = {}) => {
    const { min, max, integer = false } = options;
    
    if (!value && value !== 0) return null; // Allow empty if not required
    
    const num = parseFloat(value);
    
    if (isNaN(num)) {
      return 'Please enter a valid number';
    }
    
    if (integer && !Number.isInteger(num)) {
      return 'Please enter a whole number';
    }
    
    if (min !== undefined && num < min) {
      return `Number must be at least ${min}`;
    }
    
    if (max !== undefined && num > max) {
      return `Number must be no more than ${max}`;
    }
    
    return null;
  }
};

/**
 * Password strength calculator
 * @param {string} password - The password to evaluate
 * @returns {object} - Object containing strength score, text, and color class
 */
export const getPasswordStrength = (password) => {
  if (!password) return { strength: 0, text: '', color: '', percentage: 0 };
  
  let strength = 0;
  const checks = [
    { regex: /.{8,}/, points: 1 }, // Length >= 8
    { regex: /[a-z]/, points: 1 }, // Lowercase
    { regex: /[A-Z]/, points: 1 }, // Uppercase
    { regex: /\d/, points: 1 }, // Numbers
    { regex: /[!@#$%^&*(),.?":{}|<>]/, points: 1 }, // Special chars
    { regex: /.{12,}/, points: 1 } // Length >= 12 (bonus)
  ];

  strength = checks.reduce((total, check) => {
    return total + (check.regex.test(password) ? check.points : 0);
  }, 0);

  const strengthMap = {
    0: { text: '', color: '', percentage: 0 },
    1: { text: 'Very Weak', color: 'text-error', percentage: 20 },
    2: { text: 'Weak', color: 'text-error', percentage: 40 },
    3: { text: 'Fair', color: 'text-warning', percentage: 60 },
    4: { text: 'Good', color: 'text-info', percentage: 80 },
    5: { text: 'Strong', color: 'text-success', percentage: 90 },
    6: { text: 'Very Strong', color: 'text-success', percentage: 100 }
  };

  return { 
    strength, 
    ...strengthMap[Math.min(strength, 6)]
  };
};

/**
 * Form validation schema validator
 * @param {object} formData - The form data to validate
 * @param {object} schema - The validation schema
 * @returns {object} - Object containing isValid boolean and errors object
 */
export const validateForm = (formData, schema) => {
  const errors = {};
  let isValid = true;

  Object.keys(schema).forEach(fieldName => {
    const fieldRules = schema[fieldName];
    const fieldValue = formData[fieldName];
    
    // Check each rule for the field
    for (const rule of fieldRules) {
      let error = null;
      
      if (typeof rule === 'function') {
        // Custom validation function
        error = rule(fieldValue, formData);
      } else if (typeof rule === 'object') {
        // Rule with options
        const { type, options = {}, message } = rule;
        if (validationRules[type]) {
          error = validationRules[type](fieldValue, options);
          if (error && message) {
            error = message;
          }
        }
      } else if (typeof rule === 'string') {
        // Simple rule name
        if (validationRules[rule]) {
          error = validationRules[rule](fieldValue);
        }
      }
      
      if (error) {
        errors[fieldName] = error;
        isValid = false;
        break; // Stop at first error for this field
      }
    }
  });

  return { isValid, errors };
};

/**
 * Real-time field validation
 * @param {string} fieldName - Name of the field to validate
 * @param {any} value - Value to validate
 * @param {array} rules - Array of validation rules
 * @param {object} formData - Complete form data (for cross-field validation)
 * @returns {string|null} - Error message or null if valid
 */
export const validateField = (fieldName, value, rules, formData = {}) => {
  for (const rule of rules) {
    let error = null;
    
    if (typeof rule === 'function') {
      error = rule(value, formData);
    } else if (typeof rule === 'object') {
      const { type, options = {}, message } = rule;
      if (validationRules[type]) {
        error = validationRules[type](value, options);
        if (error && message) {
          error = message;
        }
      }
    } else if (typeof rule === 'string') {
      if (validationRules[rule]) {
        error = validationRules[rule](value);
      }
    }
    
    if (error) {
      return error;
    }
  }
  
  return null;
};

/**
 * Validation schemas for common forms
 */
export const validationSchemas = {
  signUp: {
    fullName: [
      'required',
      { type: 'name', options: { minLength: 2, maxLength: 50 } }
    ],
    email: [
      'required',
      'email'
    ],
    password: [
      'required',
      { 
        type: 'password', 
        options: { 
          minLength: 8, 
          requireUppercase: true, 
          requireLowercase: true, 
          requireNumbers: true 
        } 
      }
    ],
    confirmPassword: [
      'required',
      (value, formData) => validationRules.confirmPassword(formData.password, value)
    ]
  },

  signIn: {
    email: [
      'required',
      'email'
    ],
    password: [
      'required'
    ]
  },

  profile: {
    fullName: [
      'required',
      { type: 'name', options: { minLength: 2, maxLength: 50 } }
    ],
    email: [
      'required',
      'email'
    ],
    phone: [
      'phone'
    ],
    age: [
      { type: 'age', options: { min: 13, max: 120 } }
    ]
  },

  bookForm: {
    title: [
      'required',
      { type: 'length', options: { min: 1, max: 200 } }
    ],
    author: [
      'required',
      { type: 'name', options: { minLength: 2, maxLength: 100 } }
    ],
    isbn: [
      { type: 'length', options: { exact: 13 } },
      { type: 'numeric', options: { integer: true } }
    ],
    pages: [
      'required',
      { type: 'numeric', options: { min: 1, max: 10000, integer: true } }
    ],
    rating: [
      { type: 'numeric', options: { min: 0, max: 5 } }
    ],
    publishedDate: [
      'date'
    ]
  }
};

export default {
  validationRules,
  validateForm,
  validateField,
  getPasswordStrength,
  validationSchemas
};
