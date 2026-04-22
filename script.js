window.onload = function() {
    // Element များကို ရယူခြင်း
    const loginTab = document.getElementById('loginTab');
    const signupTab = document.getElementById('signupTab');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const authOverlay = document.getElementById('authOverlay');
    const mainContent = document.getElementById('mainContent');

    // Tab Switching Logic
    loginTab.onclick = () => {
        loginTab.classList.add('active');
        signupTab.classList.remove('active');
        loginForm.classList.remove('hidden');
        signupForm.classList.add('hidden');
    };

    signupTab.onclick = () => {
        signupTab.classList.add('active');
        loginTab.classList.remove('active');
        signupForm.classList.remove('hidden');
        loginForm.classList.add('hidden');
    };

    // Unlock Logic on Submit
    loginForm.onsubmit = (e) => {
        e.preventDefault();
        unlockShowroom();
    };

    signupForm.onsubmit = (e) => {
        e.preventDefault();
        unlockShowroom();
    };

    function unlockShowroom() {
        authOverlay.style.display = 'none'; // Lock ကိုဖျောက်မည်
        mainContent.classList.remove('blurred'); // Blur ကို ဖယ်မည်
    }
};

// Logout Function
function logout() {
    location.reload(); // Page ကို Reload လုပ်ပြီး ပြန် Lock ချမည်
}