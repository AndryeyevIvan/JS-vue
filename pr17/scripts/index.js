let form = document.querySelector('#register-form');
let username = document.querySelector('#username');
let email = document.querySelector('#email');
let password = document.querySelector('#password');
let confirmPassword =document.querySelector('#confirm-password');
let terms = document.querySelector('#terms');
let result = document.querySelector('#result');

function showError(input, errorId, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    input.setAttribute('aria-invalid', 'true');
    document.querySelector(errorId).textContent = message;
    return false;
}

function showSuccess(input, errorId) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    input.setAttribute('aria-invalid', 'false');
    document.querySelector(errorId).textContent = '';
    return true;
}

function validateName() {
    if (username.value.trim.length < 2) {
        return showError(username, '#username-error', 'Введіть мінімум 2 символи');
    }
    return showSuccess(username, '#username-error');
}

function validateEmail() {
    if (email.value.trim() === '') {
        return showError(email, '#email-error', 'Введіть нормальну пошту')
    }
    return showSuccess(email, '#email-error');
}

function validatePassword() {
    if (password.value.trim() === '' || password.value.trim().length < 8) {
        return showError(password, 'password-error', 'Пароль мінімум 8 символів')
    }
    return showSuccess(password, 'password-error');
}

function validateConfirmPassword() {
    if (confirmPassword.value.trim() === '' || confirmPassword.value !== password.value) {
        return showError(confirmPassword, 'confirm-password', 'Паролі на співпадають')
    }
    return showSuccess(confirmPassword, 'confirm-password');
}

form.addEventListener('submit', function (event) {
    event.preventDefault();
    result.textContent = '';
})