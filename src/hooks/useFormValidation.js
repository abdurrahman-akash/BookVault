import { useState, useCallback } from 'react';
import { validateForm, validateField, validationSchemas } from '../utils/validation';

/**
 * Custom hook for form validation
 * @param {object} initialFormData - Initial form data
 * @param {string|object} validationSchema - Validation schema name or custom schema
 * @returns {object} - Form state and validation functions
 */
export const useFormValidation = (initialFormData = {}, validationSchema = {}) => {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Get the actual schema object
  const schema = typeof validationSchema === 'string' 
    ? validationSchemas[validationSchema] 
    : validationSchema;

  /**
   * Update form field value
   */
  const updateField = useCallback((name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  }, [errors]);

  /**
   * Handle input change
   */
  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === 'checkbox' ? checked : value;
    updateField(name, fieldValue);
  }, [updateField]);

  /**
   * Handle field blur (for real-time validation)
   */
  const handleBlur = useCallback((e) => {
    const { name } = e.target;
    const fieldRules = schema[name];
    
    if (fieldRules) {
      const error = validateField(name, formData[name], fieldRules, formData);
      setErrors(prev => ({
        ...prev,
        [name]: error || ''
      }));
    }

    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
  }, [formData, schema]);

  /**
   * Validate entire form
   */
  const validateFormData = useCallback(() => {
    if (!schema || Object.keys(schema).length === 0) {
      return { isValid: true, errors: {} };
    }

    const validation = validateForm(formData, schema);
    setErrors(validation.errors);
    return validation;
  }, [formData, schema]);

  /**
   * Validate specific field
   */
  const validateSingleField = useCallback((fieldName) => {
    const fieldRules = schema[fieldName];
    if (!fieldRules) return null;

    const error = validateField(fieldName, formData[fieldName], fieldRules, formData);
    setErrors(prev => ({
      ...prev,
      [fieldName]: error || ''
    }));
    return error;
  }, [formData, schema]);

  /**
   * Reset form to initial state
   */
  const resetForm = useCallback(() => {
    setFormData(initialFormData);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  }, [initialFormData]);

  /**
   * Set form data (useful for editing existing data)
   */
  const setFormDataValues = useCallback((newData) => {
    setFormData(newData);
    setErrors({});
    setTouched({});
  }, []);

  /**
   * Check if form has any errors
   */
  const hasErrors = Object.values(errors).some(error => error !== '');

  /**
   * Check if form is valid
   */
  const isValid = !hasErrors && Object.keys(touched).length > 0;

  /**
   * Get field error
   */
  const getFieldError = useCallback((fieldName) => {
    return errors[fieldName] || '';
  }, [errors]);

  /**
   * Check if field has error
   */
  const hasFieldError = useCallback((fieldName) => {
    return Boolean(errors[fieldName]);
  }, [errors]);

  /**
   * Check if field is touched
   */
  const isFieldTouched = useCallback((fieldName) => {
    return Boolean(touched[fieldName]);
  }, [touched]);

  /**
   * Handle form submission
   */
  const handleSubmit = useCallback((onSubmit) => {
    return async (e) => {
      e.preventDefault();
      setIsSubmitting(true);

      // Mark all fields as touched
      const allTouched = Object.keys(schema).reduce((acc, key) => {
        acc[key] = true;
        return acc;
      }, {});
      setTouched(allTouched);

      // Validate form
      const validation = validateFormData();
      
      if (validation.isValid) {
        try {
          await onSubmit(formData);
        } catch (error) {
          console.error('Form submission error:', error);
        }
      }

      setIsSubmitting(false);
    };
  }, [formData, schema, validateFormData]);

  return {
    // Form data
    formData,
    errors,
    touched,
    isSubmitting,
    
    // Form state checks
    hasErrors,
    isValid,
    
    // Field operations
    updateField,
    handleChange,
    handleBlur,
    getFieldError,
    hasFieldError,
    isFieldTouched,
    
    // Form operations
    validateFormData,
    validateSingleField,
    handleSubmit,
    resetForm,
    setFormDataValues,
    setIsSubmitting
  };
};

export default useFormValidation;
