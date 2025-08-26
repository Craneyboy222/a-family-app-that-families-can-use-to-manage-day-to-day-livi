/* Form configuration */
export const FORM_CONFIG = {
  validation: {
    username: {
      minLength: 3,
      maxLength: 20,
      regex: /^[a-zA-Z0-9_]+$/
    },
    password: {
      minLength: 8,
      maxLength: 100,
      regex: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
    },
    email: {
      regex: /^[^@\s]+@[^@\s]+\.[^@\s]+$/
    }
  }
};