document.addEventListener('DOMContentLoaded', () => {
    const signInBox = document.getElementById('sign-in-box');
    const signUpBox = document.getElementById('sign-up-box');
    const toSignupBtn = document.getElementById('to-signup');
    const toSigninBtn = document.getElementById('to-signin');

    const signInForm = document.getElementById('sign-in-form');
    const signUpForm = document.getElementById('sign-up-form');

    // Toggle forms
    toSignupBtn.addEventListener('click', () => {
        signInBox.classList.add('hidden');
        signUpBox.classList.remove('hidden');
    });

    toSigninBtn.addEventListener('click', () => {
        signUpBox.classList.add('hidden');
        signInBox.classList.remove('hidden');
    });

    // Mock Form Submissions
    signInForm.addEventListener('submit', (e) => {
        e.preventDefault(); 
        const username = document.getElementById('signin-username').value;
        localStorage.setItem('currentUser', JSON.stringify({
            username: username,
            firstname: '',
            lastname: ''
        }));
        window.location.href = 'index.html';
    });

    signUpForm.addEventListener('submit', (e) => {
        e.preventDefault(); 
        const username = document.getElementById('signup-username').value;
        const firstname = document.getElementById('signup-firstname').value;
        const lastname = document.getElementById('signup-lastname').value;
        localStorage.setItem('currentUser', JSON.stringify({
            username: username,
            firstname: firstname,
            lastname: lastname
        }));
        window.location.href = 'index.html';
    });
});
