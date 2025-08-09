
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('loginForm'); 
    const emailInput = document.getElementById('email'); 
    const passwordInput = document.getElementById('password'); 
    const ageInput = document.getElementById('age'); 
    const messageDiv = document.getElementById('message');

    
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
        return re.test(String(email).toLowerCase()); 
    }

    
    function validatePassword(password) {
        return password.length >= 8; 
    }
    
    function validateAge(age) {
        return age >= 18 && age <= 120; 
    }
    
    function showMessage(text, isValid) {
        messageDiv.textContent = text; // 
        messageDiv.style.backgroundColor = isValid ? 'lightgreen' : 'red';
    }

    emailInput.addEventListener('input', function() {
        const email = emailInput.value.trim(); 
        if (!email) {
            showMessage('Email is required', false); 
        } else if (!validateEmail(email)) {
            showMessage('Please enter a valid email address', false); 
        } else {
            showMessage('Email is valid', true); 
        }
    });

    
    passwordInput.addEventListener('input', function() {
        const password = passwordInput.value; 
        if (!password) {
            showMessage('Password is required', false); 
        } else if (!validatePassword(password)) {
            showMessage('Password must be at least 8 characters', false); 
        } else {
            showMessage('Password is valid', true); 
        }
    });

    
    ageInput.addEventListener('input', function() {
        const age = parseInt(ageInput.value); 
        if (isNaN(age)) {
            showMessage('Please enter a valid number', false); 
        } else if (!validateAge(age)) {
            showMessage('Age must be between 18 and 120', false); 
        } else {
            showMessage('Age is valid', true); 
        }
    });

    
    form.addEventListener('submit', function(event) {
        event.preventDefault(); 
        
        
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        const age = parseInt(ageInput.value);

        
        let isValid = true;
        let errorMessage = '';

        if (!email) {
            isValid = false;
            errorMessage = 'Email is required';
        } else if (!validateEmail(email)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        } else if (!password) {
            isValid = false;
            errorMessage = 'Password is required';
        } else if (!validatePassword(password)) {
            isValid = false;
            errorMessage = 'Password must be at least 8 characters';
        } else if (isNaN(age)) {
            isValid = false;
            errorMessage = 'Please enter a valid age';
        } else if (!validateAge(age)) {
            isValid = false;
            errorMessage = 'Age must be between 18 and 120';
        }

        
        if (isValid) {
            showMessage('Form submitted successfully!', true);
            // Here you would typically send the data to a server
            console.log('Form data:', { email, password, age });
            
        } else {
            showMessage(errorMessage, false);
        }
    });
});