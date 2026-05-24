
function showNotification(content) {
    let announcement = document.getElementById('announce');
    if (announcement) {
        announcement.innerHTML = content;
    }
}

function signUp() { 
    let username = document.getElementById('username').value;
    let password = document.getElementById('password').value;
    let confirmPassword = document.getElementById('confirm-password').value;
    
    if (!username || !password || !confirmPassword) {
        showNotification('Please fill in all information!');
        return;
    } 
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match!');
        return;
    }
    
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    
    let isExisting = false;
    for (let i = 0; i < users.length; i++) {
        if (users[i].username === username) {
            isExisting = true;
            break;
        }
    }
    
    if (isExisting) {
        showNotification('Username already exists!');
        return;
    }
    
    users.push({username, password});
    localStorage.setItem('users', JSON.stringify(users));
    
    showNotification('Registration successful!');
    
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1500);
}

function logIn() {
    let username = document.getElementById('username').value;
    let password = document.getElementById('password').value;
    
    if (!username || !password) {
        showNotification('Please fill in all information!');
        return;
    }
    
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    
    let currentUser = null;
    for (let i = 0; i < users.length; i++) {
        if (users[i].username === username && users[i].password === password) {
            currentUser = users[i];
            break;
        }
    }
    
    if (currentUser) {
        showNotification('Login successful!');
        localStorage.setItem('currentUser', username);
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    } else {
        showNotification('Wrong username or password!');
    }
}