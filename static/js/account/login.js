const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const togglePasswordBtn = document.getElementById('togglePassword');
const rememberMeCheckbox = document.getElementById('rememberMe');
const successMessage = document.getElementById('successMessage');

// Toggle Password Visibility
togglePasswordBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    togglePasswordBtn.innerHTML = isPassword 
        ? '<i class="bi bi-eye-slash"></i>' 
        : '<i class="bi bi-eye"></i>';
});

// Email Validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Real-time Email Validation
emailInput.addEventListener('blur', () => {
    const errorEl = document.getElementById('emailError');
    if (emailInput.value && !validateEmail(emailInput.value)) {
        errorEl.textContent = 'Please enter a valid email address';
        errorEl.classList.add('show');
        emailInput.style.borderColor = '#ff6b6b';
    } else {
        errorEl.classList.remove('show');
        emailInput.style.borderColor = '';
    }
});

// Password Validation
passwordInput.addEventListener('blur', () => {
    const errorEl = document.getElementById('passwordError');
    if (passwordInput.value && passwordInput.value.length < 6) {
        errorEl.textContent = 'Password must be at least 6 characters';
        errorEl.classList.add('show');
        passwordInput.style.borderColor = '#ff6b6b';
    } else {
        errorEl.classList.remove('show');
        passwordInput.style.borderColor = '';
    }
});

// Clear error on input
emailInput.addEventListener('input', () => {
    document.getElementById('emailError').classList.remove('show');
    emailInput.style.borderColor = '';
});

passwordInput.addEventListener('input', () => {
    document.getElementById('passwordError').classList.remove('show');
    passwordInput.style.borderColor = '';
});

// Form Submission
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate
    let isValid = true;
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');

    if (!emailInput.value) {
        emailError.textContent = 'Email is required';
        emailError.classList.add('show');
        isValid = false;
    } else if (!validateEmail(emailInput.value)) {
        emailError.textContent = 'Please enter a valid email address';
        emailError.classList.add('show');
        isValid = false;
    }

    if (!passwordInput.value) {
        passwordError.textContent = 'Password is required';
        passwordError.classList.add('show');
        isValid = false;
    } else if (passwordInput.value.length < 6) {
        passwordError.textContent = 'Password must be at least 6 characters';
        passwordError.classList.add('show');
        isValid = false;
    }

    if (!isValid) return;

    // Simulate API call
    try {
        const btn = loginForm.querySelector('button[type="submit"]');
        btn.textContent = 'Logging in...';
        btn.disabled = true;

        // Replace this with actual API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Show success message
        successMessage.textContent = '✓ Login successful! Redirecting...';
        successMessage.classList.add('show');

        // Save remember me preference
        if (rememberMeCheckbox.checked) {
            localStorage.setItem('rememberEmail', emailInput.value);
        } else {
            localStorage.removeItem('rememberEmail');
        }

        // Redirect after 2 seconds
        setTimeout(() => {
            window.location.href = '/';
        }, 2000);
    } catch (error) {
        successMessage.textContent = '✗ Login failed. Please try again.';
        successMessage.classList.add('show');
        const btn = loginForm.querySelector('button[type="submit"]');
        btn.textContent = 'Login';
        btn.disabled = false;
    }
});

// Load saved email if "Remember me" was checked
window.addEventListener('load', () => {
    const savedEmail = localStorage.getItem('rememberEmail');
    if (savedEmail) {
        emailInput.value = savedEmail;
        rememberMeCheckbox.checked = true;
    }
});

// Social Login Buttons
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Social login integration coming soon!');
    });
});
