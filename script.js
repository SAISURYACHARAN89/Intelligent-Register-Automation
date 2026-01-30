/**
 * Intelligent Registration System - Validation Engine
 * Implements all client-side validation rules and dynamic behavior
 */

// ============================================
// Configuration Data
// ============================================

const DISPOSABLE_EMAIL_DOMAINS = [
    'tempmail.com',
    '10minutemail.com',
    'guerrillamail.com'
];

const COUNTRY_PHONE_PREFIXES = {
    'india': '+91',
    'usa': '+1',
    'uk': '+44'
};

const LOCATION_DATA = {
    'india': {
        'Maharashtra': ['Mumbai', 'Pune', 'Nagpur'],
        'Karnataka': ['Bangalore', 'Mysore', 'Mangalore'],
        'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai'],
        'Delhi': ['New Delhi', 'North Delhi', 'South Delhi']
    },
    'usa': {
        'California': ['Los Angeles', 'San Francisco', 'San Diego'],
        'Texas': ['Houston', 'Dallas', 'Austin'],
        'New York': ['New York City', 'Buffalo', 'Rochester'],
        'Florida': ['Miami', 'Orlando', 'Tampa']
    },
    'uk': {
        'England': ['London', 'Manchester', 'Birmingham'],
        'Scotland': ['Edinburgh', 'Glasgow', 'Aberdeen'],
        'Wales': ['Cardiff', 'Swansea', 'Newport'],
        'Northern Ireland': ['Belfast', 'Londonderry', 'Lisburn']
    }
};

// ============================================
// DOM Elements
// ============================================

const form = document.getElementById('registrationForm');
const submitBtn = document.getElementById('submitBtn');
const errorBanner = document.getElementById('errorBanner');
const successBanner = document.getElementById('successBanner');
const errorList = document.getElementById('errorList');

// Form Fields
const fields = {
    firstName: document.getElementById('firstName'),
    lastName: document.getElementById('lastName'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    age: document.getElementById('age'),
    gender: document.getElementsByName('gender'),
    address: document.getElementById('address'),
    country: document.getElementById('country'),
    state: document.getElementById('state'),
    city: document.getElementById('city'),
    password: document.getElementById('password'),
    confirmPassword: document.getElementById('confirmPassword'),
    terms: document.getElementById('terms')
};

// ============================================
// Validation Rules
// ============================================

const validators = {
    firstName: (value) => {
        if (!value.trim()) return 'First name is required';
        if (value.trim().length < 2) return 'First name must be at least 2 characters';
        if (!/^[A-Za-z\s]+$/.test(value)) return 'First name must contain only letters';
        return null;
    },
    
    lastName: (value) => {
        if (!value.trim()) return 'Last name is required';
        if (value.trim().length < 2) return 'Last name must be at least 2 characters';
        if (!/^[A-Za-z\s]+$/.test(value)) return 'Last name must contain only letters';
        return null;
    },
    
    email: (value) => {
        if (!value.trim()) return 'Email is required';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return 'Please enter a valid email address';
        
        const domain = value.split('@')[1];
        if (DISPOSABLE_EMAIL_DOMAINS.includes(domain)) {
            return 'Disposable email addresses are not allowed';
        }
        return null;
    },
    
    phone: (value) => {
        if (!value.trim()) return 'Phone number is required';
        
        const country = fields.country.value;
        if (!country) return 'Please select a country first';
        
        const prefix = COUNTRY_PHONE_PREFIXES[country];
        if (!value.startsWith(prefix)) {
            return `Phone number must start with ${prefix} for ${country}`;
        }
        
        const phoneRegex = /^\+\d{1,3}\s?\d{8,12}$/;
        if (!phoneRegex.test(value.replace(/\s/g, ''))) {
            return 'Please enter a valid phone number';
        }
        return null;
    },
    
    age: (value) => {
        if (value && (value < 1 || value > 120)) {
            return 'Age must be between 1 and 120';
        }
        return null;
    },
    
    gender: () => {
        const checked = Array.from(fields.gender).filter(cb => cb.checked);
        if (checked.length === 0) return 'Please select a gender';
        if (checked.length > 1) return 'Please select only one gender';
        return null;
    },
    
    country: (value) => {
        if (!value) return 'Country is required';
        return null;
    },
    
    state: (value) => {
        if (!value) return 'State is required';
        return null;
    },
    
    city: (value) => {
        if (!value) return 'City is required';
        return null;
    },
    
    password: (value) => {
        if (!value) return 'Password is required';
        if (value.length < 6) return 'Password must be at least 6 characters';
        return null;
    },
    
    confirmPassword: (value) => {
        if (!value) return 'Please confirm your password';
        if (value !== fields.password.value) return 'Passwords do not match';
        return null;
    },
    
    terms: (checked) => {
        if (!checked) return 'You must agree to the terms and conditions';
        return null;
    }
};

// ============================================
// Validation Functions
// ============================================

function validateField(fieldName) {
    let value, error;
    
    if (fieldName === 'gender') {
        error = validators.gender();
    } else if (fieldName === 'terms') {
        value = fields.terms.checked;
        error = validators.terms(value);
    } else {
        value = fields[fieldName].value;
        error = validators[fieldName](value);
    }
    
    displayFieldError(fieldName, error);
    return !error;
}

function displayFieldError(fieldName, error) {
    const errorSpan = document.getElementById(`${fieldName}-error`);
    
    if (error) {
        errorSpan.textContent = error;
        
        if (fieldName === 'gender') {
            document.querySelector('.gender-group').parentElement.classList.add('error');
        } else if (fieldName === 'terms') {
            fields.terms.parentElement.classList.add('error');
        } else {
            fields[fieldName].classList.add('error');
            fields[fieldName].parentElement.classList.add('error');
        }
    } else {
        errorSpan.textContent = '';
        
        if (fieldName === 'gender') {
            document.querySelector('.gender-group').parentElement.classList.remove('error');
        } else if (fieldName === 'terms') {
            fields.terms.parentElement.classList.remove('error');
        } else {
            fields[fieldName].classList.remove('error');
            fields[fieldName].parentElement.classList.remove('error');
        }
    }
}

function validateForm() {
    const errors = [];
    const fieldsToValidate = [
        'firstName', 'lastName', 'email', 'phone', 'age',
        'gender', 'country', 'state', 'city',
        'password', 'confirmPassword', 'terms'
    ];
    
    fieldsToValidate.forEach(fieldName => {
        if (!validateField(fieldName)) {
            const errorSpan = document.getElementById(`${fieldName}-error`);
            if (errorSpan.textContent) {
                errors.push(errorSpan.textContent);
            }
        }
    });
    
    if (errors.length > 0) {
        showErrorBanner(errors);
        return false;
    }
    
    hideErrorBanner();
    return true;
}

// ============================================
// Password Strength Checker
// ============================================

function checkPasswordStrength(password) {
    const strengthFill = document.getElementById('strengthFill');
    const strengthText = document.getElementById('strengthText');
    
    if (!password) {
        strengthFill.className = 'strength-fill';
        strengthText.textContent = 'Password strength';
        strengthText.className = 'strength-text';
        return;
    }
    
    let strength = 'weak';
    
    const hasLetters = /[A-Za-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
    
    if (password.length >= 6) {
        if (hasLetters && hasNumbers && hasSpecial) {
            strength = 'strong';
        } else if ((hasLetters && hasNumbers) || (hasLetters && hasSpecial) || (hasNumbers && hasSpecial)) {
            strength = 'medium';
        }
    }
    
    strengthFill.className = `strength-fill ${strength}`;
    strengthText.className = `strength-text ${strength}`;
    
    switch(strength) {
        case 'weak':
            strengthText.textContent = '🔴 Weak password';
            break;
        case 'medium':
            strengthText.textContent = '🟠 Medium password';
            break;
        case 'strong':
            strengthText.textContent = '🟢 Strong password';
            break;
    }
}

// ============================================
// Dynamic Dropdown Logic
// ============================================

function updateStateDropdown() {
    const country = fields.country.value;
    const stateSelect = fields.state;
    const citySelect = fields.city;
    
    // Reset state and city
    stateSelect.innerHTML = '<option value="">Select State</option>';
    citySelect.innerHTML = '<option value="">Select State First</option>';
    citySelect.disabled = true;
    
    if (country && LOCATION_DATA[country]) {
        stateSelect.disabled = false;
        const states = Object.keys(LOCATION_DATA[country]);
        
        states.forEach(state => {
            const option = document.createElement('option');
            option.value = state;
            option.textContent = state;
            stateSelect.appendChild(option);
        });
    } else {
        stateSelect.disabled = true;
    }
    
    // Clear validation errors when country changes
    displayFieldError('state', null);
    displayFieldError('city', null);
}

function updateCityDropdown() {
    const country = fields.country.value;
    const state = fields.state.value;
    const citySelect = fields.city;
    
    // Reset city
    citySelect.innerHTML = '<option value="">Select City</option>';
    
    if (country && state && LOCATION_DATA[country][state]) {
        citySelect.disabled = false;
        const cities = LOCATION_DATA[country][state];
        
        cities.forEach(city => {
            const option = document.createElement('option');
            option.value = city;
            option.textContent = city;
            citySelect.appendChild(option);
        });
    } else {
        citySelect.disabled = true;
    }
    
    // Clear validation error when state changes
    displayFieldError('city', null);
}

// ============================================
// Banner Management
// ============================================

function showErrorBanner(errors) {
    errorList.innerHTML = '';
    errors.forEach(error => {
        const li = document.createElement('li');
        li.textContent = error;
        errorList.appendChild(li);
    });
    errorBanner.classList.remove('hidden');
    errorBanner.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function hideErrorBanner() {
    errorBanner.classList.add('hidden');
}

function showSuccessBanner() {
    successBanner.classList.remove('hidden');
    successBanner.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    setTimeout(() => {
        successBanner.classList.add('hidden');
    }, 5000);
}

// ============================================
// Submit Button State Management
// ============================================

function updateSubmitButtonState() {
    const requiredFields = [
        'firstName', 'lastName', 'email', 'phone',
        'country', 'state', 'city', 'password', 'confirmPassword'
    ];
    
    const allFilled = requiredFields.every(fieldName => {
        return fields[fieldName].value.trim() !== '';
    });
    
    const genderChecked = Array.from(fields.gender).some(cb => cb.checked);
    const termsChecked = fields.terms.checked;
    
    submitBtn.disabled = !(allFilled && genderChecked && termsChecked);
}

// ============================================
// Form Reset
// ============================================

function resetForm() {
    form.reset();
    
    // Reset dropdowns
    fields.state.disabled = true;
    fields.city.disabled = true;
    fields.state.innerHTML = '<option value="">Select Country First</option>';
    fields.city.innerHTML = '<option value="">Select State First</option>';
    
    // Reset password strength
    const strengthFill = document.getElementById('strengthFill');
    const strengthText = document.getElementById('strengthText');
    strengthFill.className = 'strength-fill';
    strengthText.textContent = 'Password strength';
    strengthText.className = 'strength-text';
    
    // Clear all error messages
    document.querySelectorAll('.error-message').forEach(span => {
        span.textContent = '';
    });
    
    // Remove error classes
    document.querySelectorAll('.error').forEach(el => {
        el.classList.remove('error');
    });
    
    // Disable submit button
    submitBtn.disabled = true;
    
    hideErrorBanner();
}

// ============================================
// Event Listeners
// ============================================

// Real-time validation for text inputs
fields.firstName.addEventListener('input', () => {
    validateField('firstName');
    updateSubmitButtonState();
});

fields.lastName.addEventListener('input', () => {
    validateField('lastName');
    updateSubmitButtonState();
});

fields.email.addEventListener('input', () => {
    validateField('email');
    updateSubmitButtonState();
});

fields.phone.addEventListener('input', () => {
    validateField('phone');
    updateSubmitButtonState();
});

fields.age.addEventListener('input', () => {
    validateField('age');
});

// Gender checkboxes - ensure only one is selected
Array.from(fields.gender).forEach(checkbox => {
    checkbox.addEventListener('change', (e) => {
        if (e.target.checked) {
            Array.from(fields.gender).forEach(cb => {
                if (cb !== e.target) cb.checked = false;
            });
        }
        validateField('gender');
        updateSubmitButtonState();
    });
});

// Country change
fields.country.addEventListener('change', () => {
    updateStateDropdown();
    validateField('country');
    updateSubmitButtonState();
    
    // Update phone validation hint
    const prefix = COUNTRY_PHONE_PREFIXES[fields.country.value];
    if (prefix) {
        fields.phone.placeholder = `${prefix} 1234567890`;
    }
});

// State change
fields.state.addEventListener('change', () => {
    updateCityDropdown();
    validateField('state');
    updateSubmitButtonState();
});

// City change
fields.city.addEventListener('change', () => {
    validateField('city');
    updateSubmitButtonState();
});

// Password with strength checker
fields.password.addEventListener('input', () => {
    checkPasswordStrength(fields.password.value);
    validateField('password');
    
    // Re-validate confirm password if it has value
    if (fields.confirmPassword.value) {
        validateField('confirmPassword');
    }
    updateSubmitButtonState();
});

// Confirm Password
fields.confirmPassword.addEventListener('input', () => {
    validateField('confirmPassword');
    updateSubmitButtonState();
});

// Terms checkbox
fields.terms.addEventListener('change', () => {
    validateField('terms');
    updateSubmitButtonState();
});

// Form submission
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    hideErrorBanner();
    
    if (validateForm()) {
        // Form is valid - show success message
        showSuccessBanner();
        
        // Log form data (for demonstration)
        console.log('Form submitted successfully!');
        console.log({
            firstName: fields.firstName.value,
            lastName: fields.lastName.value,
            email: fields.email.value,
            phone: fields.phone.value,
            age: fields.age.value,
            gender: Array.from(fields.gender).find(cb => cb.checked)?.value,
            address: fields.address.value,
            country: fields.country.value,
            state: fields.state.value,
            city: fields.city.value
        });
        
        // Reset form after successful submission
        setTimeout(() => {
            resetForm();
        }, 1500);
    }
});

// ============================================
// Initialize
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Intelligent Registration System Initialized');
    updateSubmitButtonState();
});
