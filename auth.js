const authTitle = document.getElementById('auth-title');
const mainBtn = document.getElementById('main-btn');
const toggleLink = document.getElementById('toggle-link');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const message = document.getElementById('message');

let isLoginMode = true;

// Mode Sombre Persistant
if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark-mode');
document.getElementById('theme-toggle').onclick = () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
};

toggleLink.onclick = (e) => {
    e.preventDefault();
    isLoginMode = !isLoginMode;
    authTitle.textContent = isLoginMode ? "Connexion" : "Inscription";
    mainBtn.textContent = isLoginMode ? "Se connecter" : "S'inscrire";
    usernameInput.style.display = isLoginMode ? "none" : "block";
    toggleLink.textContent = isLoginMode ? "S'inscrire" : "Se connecter";
};

mainBtn.onclick = () => {
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const users = JSON.parse(localStorage.getItem('users')) || [];

    if (isLoginMode) {
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            window.location.href = 'index.html';
        } else {
            message.textContent = "Identifiants invalides"; message.style.color = "red";
        }
    } else {
        const name = usernameInput.value.trim();
        if (!name || !email || !password) return;
        if (users.some(u => u.email === email)) {
            message.textContent = "Cet email est déjà utilisé"; message.style.color = "red";
            return;
        }
        users.push({ name, email, password });
        localStorage.setItem('users', JSON.stringify(users));
        message.textContent = "Compte créé ! Connectez-vous."; message.style.color = "green";
        toggleLink.click();
    }
};