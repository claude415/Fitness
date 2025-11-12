/**
 * Password validation utilities
 */

export interface PasswordStrengthResult {
  isValid: boolean;
  errors: string[];
  strength: 'weak' | 'medium' | 'strong';
}

/**
 * Validates password strength based on the following criteria:
 * - Must have 8 characters in length
 * - Must have 3 of the following 4 groups: Lower case, Upper case, numbers and special characters !@#$%^&*
 */
export const validatePasswordStrength = (password: string): PasswordStrengthResult => {
  const errors: string[] = [];
  let groupCount = 0;

  // Check minimum length
  if (!password || password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }

  // Check character groups
  const hasLowerCase = /[a-z]/.test(password);
  const hasUpperCase = /[A-Z]/.test(password);
  const hasNumbers = /[0-9]/.test(password);
  const hasSpecialChars = /[!@#$%^&*]/.test(password);

  if (hasLowerCase) groupCount++;
  if (hasUpperCase) groupCount++;
  if (hasNumbers) groupCount++;
  if (hasSpecialChars) groupCount++;

  if (groupCount < 3) {
    errors.push('Password must contain at least 3 of the following: lowercase letters, uppercase letters, numbers, and special characters (!@#$%^&*)');
  }

  // Determine strength
  let strength: 'weak' | 'medium' | 'strong' = 'weak';
  if (password.length >= 8 && groupCount >= 3) {
    strength = groupCount === 4 ? 'strong' : 'medium';
  }

  return {
    isValid: errors.length === 0,
    errors,
    strength
  };
};

/**
 * React Admin compatible password validation function
 * Validates individual password field
 */
export const passwordStrengthValidator = () => {
  return (value: string) => {
    if (!value) {
      return undefined; // Let required() validator handle empty values
    }

    const result = validatePasswordStrength(value);
    if (!result.isValid) {
      return result.errors.join('. ');
    }
    return undefined;
  };
};

/**
 * React Admin compatible password confirmation validation function
 * Validates that password and confirmPassword match, and both meet strength requirements
 */
export const passwordMatchValidator = () => {
  return (value: string, allValues: any) => {
    const { confirmPassword, password } = allValues;

    // If either field has a value, both must match
    if ((!!password || !!confirmPassword) && password !== confirmPassword) {
      return 'Passwords must match';
    }

    // If this is the confirmPassword field and password exists, validate strength
    if (value && password) {
      const result = validatePasswordStrength(password);
      if (!result.isValid) {
        return result.errors.join('. ');
      }
    }

    return undefined;
  };
};

/**
 * Combined password validation for forms that need both strength and match validation
 * Use this for password fields in forms with confirmation
 */
export const passwordWithConfirmationValidator = () => {
  return (value: string, allValues: any) => {
    // First check strength
    const strengthError = passwordStrengthValidator()(value);
    if (strengthError) {
      return strengthError;
    }

    // Then check match
    const matchError = passwordMatchValidator()(value, allValues);
    if (matchError) {
      return matchError;
    }

    return undefined;
  };
};

/**
 * Simple password match validator for confirm password fields
 * Only checks if passwords match, doesn't validate strength
 */
export const confirmPasswordValidator = () => {
  return (value: string, allValues: any) => {
    const { password } = allValues;
    if ((!!password || !!value) && password !== value) {
      return 'Passwords must match';
    }
    return undefined;
  };
};
