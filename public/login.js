document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    
    if (user === 'admin' && pass === 'password') {
        
        localStorage.setItem('isLoggedIn', 'true');
        
        
        window.location.href = 'index.html';
    } else {
        const errorDiv = document.getElementById('loginError');
        if (errorDiv) {
            errorDiv.innerText = "Invalid username or password";
            errorDiv.classList.remove('hidden');
            errorDiv.style.color = "red";
        } else {
            alert("Invalid username or password");
        }
    }
});