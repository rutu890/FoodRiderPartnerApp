
export const validateMobile = value =>
  /^[6-9]\d{9}$/.test(value.trim());

export const validateEmail = value =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export const validatePassword = value =>
  value.length >= 8 &&
  /[A-Za-z]/.test(value) &&
  /\d/.test(value);

export const validateName = value =>
  /^[A-Za-z][A-Za-z\s.'-]{2,49}$/.test(value.trim());

export const validateRegistration = values => {
  const errors = {};

  if (!validateName(values.fullName))
    errors.fullName = 'Enter your full name';

  if (!validateMobile(values.mobile))
    errors.mobile = 'Enter a valid 10-digit Indian mobile number';

  if (!validateEmail(values.email))
    errors.email = 'Enter a valid email address';

  if (!validatePassword(values.password))
    errors.password = 'Password must contain 8 characters and a number';

  if (values.password !== values.confirmPassword)
    errors.confirmPassword = 'Passwords do not match';

  if (!values.city.trim())
    errors.city = 'Select or enter your city';

  if (!values.vehicle)
    errors.vehicle = 'Choose your vehicle type';

  if (!values.acceptTerms)
    errors.acceptTerms = 'Please accept the terms';

  return errors;
};
