# Form Validation System

This project includes a comprehensive form validation system that provides reusable validation functions, custom hooks, and predefined schemas for common form types.

## 📁 File Structure

```
src/
├── utils/
│   └── validation.js          # Core validation utilities and rules
├── hooks/
│   └── useFormValidation.js   # Custom hook for form validation
└── components/
    ├── SignUp/
    │   └── SignUp.jsx         # Uses validation system
    ├── SignIn/
    │   └── SignIn.jsx         # Uses validation system
    └── BookForm/
        └── BookForm.jsx       # Uses validation system
```

## 🔧 Core Components

### 1. Validation Rules (`utils/validation.js`)

The validation system includes the following built-in rules:

#### Basic Validation Rules:
- **`required`** - Field must have a value
- **`email`** - Valid email format
- **`password`** - Strong password validation
- **`confirmPassword`** - Password confirmation matching
- **`name`** - Name validation with length constraints
- **`phone`** - Phone number validation
- **`url`** - URL format validation
- **`age`** - Age validation with min/max constraints
- **`date`** - Date validation with optional min/max dates
- **`length`** - String length validation
- **`numeric`** - Number validation with optional constraints

#### Advanced Features:
- **Password Strength Calculator** - Real-time password strength assessment
- **Cross-field Validation** - Validate fields against other form fields
- **Custom Validation Functions** - Define your own validation logic

### 2. Form Validation Hook (`hooks/useFormValidation.js`)

A custom React hook that manages form state and validation:

```jsx
const {
  formData,           // Current form data
  errors,             // Validation errors
  isSubmitting,       // Form submission state
  handleChange,       // Input change handler
  handleBlur,         // Input blur handler (for real-time validation)
  handleSubmit,       // Form submission handler
  // ... more utilities
} = useFormValidation(initialData, validationSchema);
```

## 🚀 Usage Examples

### Example 1: Using Predefined Schema (Sign In)

```jsx
import { useFormValidation } from '../../hooks/useFormValidation';

const SignIn = () => {
  const {
    formData,
    errors,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit
  } = useFormValidation(
    { email: '', password: '' },
    'signIn' // Predefined schema
  );

  const onSubmit = handleSubmit(async (data) => {
    // Handle form submission
    console.log('Form data:', data);
  });

  return (
    <form onSubmit={onSubmit}>
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        onBlur={handleBlur} // Real-time validation
        className={errors.email ? 'input-error' : ''}
      />
      {errors.email && <span>{errors.email}</span>}
      
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Signing In...' : 'Sign In'}
      </button>
    </form>
  );
};
```

### Example 2: Custom Validation Schema

```jsx
const customSchema = {
  fullName: [
    'required',
    { type: 'name', options: { minLength: 2, maxLength: 50 } }
  ],
  email: [
    'required',
    'email'
  ],
  age: [
    { type: 'age', options: { min: 18, max: 100 } }
  ],
  website: [
    'url'
  ],
  password: [
    'required',
    { 
      type: 'password', 
      options: { 
        minLength: 8,
        requireUppercase: true,
        requireLowercase: true,
        requireNumbers: true,
        requireSpecialChars: true
      }
    }
  ]
};

const MyForm = () => {
  const validation = useFormValidation(initialData, customSchema);
  // ... rest of component
};
```

### Example 3: Password Strength Indicator

```jsx
import { getPasswordStrength } from '../../utils/validation';

const PasswordField = ({ password }) => {
  const strength = getPasswordStrength(password);

  return (
    <div>
      <input type="password" value={password} />
      <div className="password-strength">
        <div 
          className="progress-bar"
          style={{ width: `${strength.percentage}%` }}
        />
        <span className={strength.color}>{strength.text}</span>
      </div>
    </div>
  );
};
```

## 📋 Predefined Validation Schemas

The system includes ready-to-use schemas for common forms:

### 1. Sign Up Schema (`signUp`)
- Full name (required, 2-50 characters)
- Email (required, valid format)
- Password (required, strong password rules)
- Confirm password (required, must match password)

### 2. Sign In Schema (`signIn`)
- Email (required, valid format)
- Password (required)

### 3. Profile Schema (`profile`)
- Full name (required, 2-50 characters)
- Email (required, valid format)
- Phone (optional, valid format)
- Age (optional, 13-120 years)

### 4. Book Form Schema (`bookForm`)
- Title (required, 1-200 characters)
- Author (required, 2-100 characters)
- ISBN (optional, exactly 13 digits)
- Pages (required, 1-10000 pages)
- Rating (optional, 0-5 stars)
- Published date (optional, valid date)

## 🎯 Validation Rules Reference

### Required Field
```jsx
'required'
// or with custom message
{ type: 'required', message: 'This field is mandatory' }
```

### Email Validation
```jsx
'email'
```

### Password Validation
```jsx
{
  type: 'password',
  options: {
    minLength: 8,              // Minimum length
    requireUppercase: true,    // Require uppercase letter
    requireLowercase: true,    // Require lowercase letter
    requireNumbers: true,      // Require numbers
    requireSpecialChars: false // Require special characters
  }
}
```

### Name Validation
```jsx
{
  type: 'name',
  options: {
    minLength: 2,     // Minimum length
    maxLength: 50     // Maximum length
  }
}
```

### Numeric Validation
```jsx
{
  type: 'numeric',
  options: {
    min: 0,           // Minimum value
    max: 100,         // Maximum value
    integer: true     // Must be whole number
  }
}
```

### Length Validation
```jsx
{
  type: 'length',
  options: {
    min: 5,           // Minimum length
    max: 20,          // Maximum length
    exact: 10         // Exact length required
  }
}
```

### Custom Validation Function
```jsx
(value, formData) => {
  if (value !== formData.password) {
    return 'Passwords must match';
  }
  return null; // Return null if valid
}
```

## 🔄 Real-time Validation

The system supports real-time validation on field blur:

```jsx
<input
  name="email"
  value={formData.email}
  onChange={handleChange}
  onBlur={handleBlur}        // Validates field when user leaves it
  className={errors.email ? 'error' : ''}
/>
```

## 🎨 Integration with DaisyUI

The validation system works seamlessly with DaisyUI components:

```jsx
<div className="form-control">
  <label className="label">
    <span className="label-text">Email</span>
  </label>
  <input
    type="email"
    name="email"
    value={formData.email}
    onChange={handleChange}
    onBlur={handleBlur}
    className={`input input-bordered ${errors.email ? 'input-error' : ''}`}
    placeholder="Enter your email"
  />
  {errors.email && (
    <label className="label">
      <span className="label-text-alt text-error">{errors.email}</span>
    </label>
  )}
</div>
```

## 🔧 Advanced Features

### Form State Management
```jsx
const {
  formData,          // Current form values
  errors,            // Validation errors object
  touched,           // Fields that have been interacted with
  isSubmitting,      // Form submission loading state
  hasErrors,         // Boolean: any validation errors exist
  isValid,           // Boolean: form is valid and ready to submit
  
  // Field operations
  updateField,       // Update single field value
  getFieldError,     // Get error for specific field
  hasFieldError,     // Check if field has error
  isFieldTouched,    // Check if field has been touched
  
  // Form operations
  validateFormData,  // Manually validate entire form
  validateSingleField, // Validate single field
  resetForm,         // Reset form to initial state
  setFormDataValues  // Set form data (useful for editing)
} = useFormValidation(initialData, schema);
```

### Password Strength Features
```jsx
const strength = getPasswordStrength(password);
// Returns: { strength: 0-6, text: string, color: string, percentage: number }
```

## 🔒 Security Considerations

1. **Client-side Only**: This validation is for UX purposes only. Always validate on the server.
2. **Sanitization**: The system doesn't sanitize input - implement server-side sanitization.
3. **Rate Limiting**: Implement rate limiting for form submissions on the server.

## 🎯 Best Practices

1. **Use Real-time Validation**: Add `onBlur={handleBlur}` for better UX
2. **Show Loading States**: Use `isSubmitting` to disable forms during submission
3. **Custom Error Messages**: Provide user-friendly error messages
4. **Accessibility**: Always include proper labels and ARIA attributes
5. **Server Validation**: Never rely solely on client-side validation

## 🚀 Getting Started

1. Import the hook and utilities:
```jsx
import { useFormValidation } from '../../hooks/useFormValidation';
import { getPasswordStrength } from '../../utils/validation';
```

2. Set up your form:
```jsx
const { formData, errors, handleChange, handleSubmit } = useFormValidation(
  initialData,
  validationSchema
);
```

3. Connect to your form elements:
```jsx
<input
  name="fieldName"
  value={formData.fieldName}
  onChange={handleChange}
  className={errors.fieldName ? 'error' : ''}
/>
```

4. Handle form submission:
```jsx
const onSubmit = handleSubmit(async (data) => {
  // Your submission logic here
});

<form onSubmit={onSubmit}>
  {/* form fields */}
</form>
```

This validation system provides a robust, reusable solution for all your form validation needs while maintaining a great user experience.
