document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const genderSelect = document.getElementById('gender');

    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const genderError = document.getElementById('genderError');

    // Валидация в реальном времени
    emailInput.addEventListener('input', validateEmail);
    passwordInput.addEventListener('input', validatePassword);
    genderSelect.addEventListener('change', validateGender);

    function validateEmail() {
        const email = emailInput.value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email) {
            emailError.textContent = 'Email обязателен';
            return false;
        } else if (!emailRegex.test(email)) {
            emailError.textContent = 'Введите корректный email';
            return false;
        } else {
            emailError.textContent = '';
            return true;
        }
    }

    function validatePassword() {
        const password = passwordInput.value;

        if (!password) {
            passwordError.textContent = 'Пароль обязателен';
            return false;
        } else if (password.length < 8) {
            passwordError.textContent = 'Пароль должен содержать минимум 8 символов';
            return false;
        } else {
            passwordError.textContent = '';
            return true;
        }
    }

    function validateGender() {
        const gender = genderSelect.value;

        if (!gender) {
            genderError.textContent = 'Выберите пол';
            return false;
        } else {
            genderError.textContent = '';
            return true;
        }
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();
        const isGenderValid = validateGender();

        if (isEmailValid && isPasswordValid && isGenderValid) {
            // Создаем объект с данными формы
            const formData = {
                email: emailInput.value,
                password: passwordInput.value,
                gender: genderSelect.value
            };

            // Выводим запрос в консоль
            console.log('Форма отправлена:', formData);
            console.log('Метод: POST');
            console.log('URL: /api/register');
            console.log('Headers: { "Content-Type": "application/json" }');
            console.log('Body:', JSON.stringify(formData, null, 2));

            // Здесь можно добавить реальный AJAX запрос
            // fetch('/api/register', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json'
            //     },
            //     body: JSON.stringify(formData)
            // })

            alert('Форма успешно отправлена! Проверьте консоль для просмотра запроса.');
            form.reset();
        }
    });
});