// Global variables to store user data
let userData = {
    nama: '',
    kelas: '',
    nomorHP: '',
    pin: ''
};

// Global variables for payment data
let paymentHistory = [];
let currentPaymentMethod = '';
let transactionCounter = 1;

// Function to show different screens
function showScreen(screenId) {
    // Hide all screens
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Show the target screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
    }
    
    // Update bottom navigation active state
    updateBottomNav(screenId);
    
    // Scroll to top
    window.scrollTo(0, 0);
    
    // Update profile if going to profile screen
    if (screenId === 'profil-screen') {
        updateProfileDisplay();
    }
    
    // Update riwayat if going to riwayat screen
    if (screenId === 'riwayat-screen') {
        updatePaymentHistory();
    }
    
    // Update beranda if going to beranda screen
    if (screenId === 'beranda-screen') {
        updateRecentActivity();
    }
}

// Function to update bottom navigation active state
function updateBottomNav(screenId) {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
    });
    
    // Find the corresponding nav item and make it active
    if (screenId === 'beranda-screen') {
        const berandaNav = document.querySelector('#beranda-screen .nav-item');
        if (berandaNav) berandaNav.classList.add('active');
    } else if (screenId === 'riwayat-screen') {
        const riwayatNav = document.querySelector('#riwayat-screen .nav-item:nth-child(2)');
        if (riwayatNav) riwayatNav.classList.add('active');
    } else if (screenId === 'profil-screen') {
        const profilNav = document.querySelector('#profil-screen .nav-item:nth-child(3)');
        if (profilNav) profilNav.classList.add('active');
    }
}

// Function to handle form submissions
function handleLogin(event) {
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    
    // Store user data
    userData.nama = formData.get('nama');
    userData.kelas = formData.get('kelas');
    userData.nomorHP = formData.get('nomorHP');
    userData.pin = formData.get('pin');
    
    // Validate form
    const errors = validateForm(formData);
    if (errors.length > 0) {
        showErrors(errors);
        return;
    }
    
    // Show loading state
    const submitBtn = event.target.querySelector('button[type="submit"]');
    showLoading(submitBtn);
    
    // Simulate login process
    setTimeout(() => {
        // Navigate to beranda
        showScreen('beranda-screen');
        
        // Show success message
        showToast('Login berhasil! Selamat datang ' + userData.nama);
    }, 1500);
}

function handleGmailLogin(event) {
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    
    // Validate form
    const errors = validateGmailForm(formData);
    if (errors.length > 0) {
        showErrors(errors);
        return;
    }
    
    // Show loading state
    const submitBtn = event.target.querySelector('button[type="submit"]');
    showLoading(submitBtn);
    
    // Simulate Gmail login process
    setTimeout(() => {
        // Navigate to beranda
        showScreen('beranda-screen');
        
        // Show success message
        showToast('Login dengan Gmail berhasil!');
    }, 1500);
}

function handleFacebookLogin(event) {
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    
    // Validate form
    const errors = validateFacebookForm(formData);
    if (errors.length > 0) {
        showErrors(errors);
        return;
    }
    
    // Show loading state
    const submitBtn = event.target.querySelector('button[type="submit"]');
    showLoading(submitBtn);
    
    // Simulate Facebook login process
    setTimeout(() => {
        // Navigate to beranda
        showScreen('beranda-screen');
        
        // Show success message
        showToast('Login dengan Facebook berhasil!');
    }, 1500);
}

// Function to handle signup
function handleSignup(event) {
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    
    // Validate form
    const errors = validateSignupForm(formData);
    if (errors.length > 0) {
        showErrors(errors);
        return;
    }
    
    // Show loading state
    const submitBtn = event.target.querySelector('button[type="submit"]');
    showLoading(submitBtn);
    
    // Simulate signup process
    setTimeout(() => {
        // Store user data
        userData.nama = formData.get('nama');
        userData.kelas = formData.get('kelas');
        userData.nomorHP = formData.get('nomorHP');
        userData.pin = formData.get('pin');
        userData.email = formData.get('email');
        
        // Show success message
        showToast('Pendaftaran berhasil! Selamat datang ' + userData.nama);
        
        // Navigate to beranda
        setTimeout(() => {
            showScreen('beranda-screen');
            
            // Clear form fields
            event.target.reset();
        }, 1000);
    }, 2000);
}

// Function to update profile display
function updateProfileDisplay() {
    if (userData.nama) {
        document.getElementById('profile-nama').textContent = userData.nama;
    }
    if (userData.kelas) {
        document.getElementById('profile-kelas').textContent = userData.kelas;
    }
    if (userData.nomorHP) {
        document.getElementById('profile-nomor-hp').textContent = 'No. HP: ' + userData.nomorHP;
    }
}

// Function to edit profile
function editProfile() {
    // For now, just show a message
    showToast('Fitur edit profil akan segera hadir!');
    
    // You can implement a modal or navigate to edit profile screen here
}

// Function to logout
function logout() {
    // Clear user data
    userData = {
        nama: '',
        kelas: '',
        nomorHP: '',
        pin: ''
    };
    
    // Clear payment history
    paymentHistory = [];
    transactionCounter = 1;
    
    // Show logout message
    showToast('Logout berhasil!');
    
    // Navigate back to login screen
    setTimeout(() => {
        showScreen('login-screen');
        
        // Clear form fields
        document.getElementById('login-form').reset();
    }, 1000);
}

// Function to handle payment method selection
function selectPaymentMethod(method) {
    currentPaymentMethod = method;
    
    // Update payment confirmation screen
    document.getElementById('selected-method').textContent = method;
    
    // Set method details based on type
    let methodDetails = '';
    if (method.includes('Transfer')) {
        methodDetails = 'Transfer antar bank';
    } else if (method.includes('Virtual Account')) {
        methodDetails = 'Pembayaran virtual account';
    } else if (method.includes('Tunai')) {
        methodDetails = 'Pembayaran langsung ke petugas';
    }
    document.getElementById('method-details').textContent = methodDetails;
    
    // Navigate to payment confirmation
    showScreen('payment-confirmation-screen');
}

// Function to process payment
function processPayment() {
    // Show loading state
    showToast('Memproses pembayaran...');
    
    // Simulate payment processing
    setTimeout(() => {
        // Generate transaction ID
        const transactionId = 'TRX-' + String(transactionCounter).padStart(3, '0');
        
        // Get current date and time
        const now = new Date();
        const paymentDate = formatDate(now);
        const paymentTime = formatTime(now);
        
        // Create payment record
        const paymentRecord = {
            id: transactionId,
            method: currentPaymentMethod,
            amount: 1000000,
            date: now,
            formattedDate: paymentDate,
            formattedTime: paymentTime,
            status: 'Berhasil',
            details: [
                { title: 'Biaya Pendidikan', subtitle: 'SPP', amount: 500000 },
                { title: 'Biaya Makan', subtitle: 'Uang Makan', amount: 300000 },
                { title: 'Biaya Perlengkapan', subtitle: 'Perlengkapan', amount: 200000 }
            ]
        };
        
        // Add to payment history
        paymentHistory.unshift(paymentRecord);
        
        // Increment transaction counter
        transactionCounter++;
        
        // Update success screen
        document.getElementById('transaction-id').textContent = transactionId;
        document.getElementById('success-method').textContent = currentPaymentMethod;
        document.getElementById('payment-date').textContent = paymentDate;
        document.getElementById('payment-time').textContent = paymentTime;
        
        // Navigate to success screen
        showScreen('payment-success-screen');
        
        // Show success message
        showToast('Pembayaran berhasil!');
    }, 2000);
}

// Function to format date
function formatDate(date) {
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return date.toLocaleDateString('id-ID', options);
}

// Function to format time
function formatTime(date) {
    const options = { 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit'
    };
    return date.toLocaleTimeString('id-ID', options);
}

// Function to update payment history display
function updatePaymentHistory() {
    const historyList = document.querySelector('#riwayat-screen .history-list');
    
    if (paymentHistory.length === 0) {
        historyList.innerHTML = `
            <div class="empty-history">
                <div class="empty-icon">
                    <i class="fas fa-clock"></i>
                </div>
                <h3>Belum ada riwayat pembayaran</h3>
                <p>Riwayat pembayaran Anda akan muncul di sini</p>
            </div>
        `;
        return;
    }
    
    let historyHTML = '';
    paymentHistory.forEach(payment => {
        const totalAmount = payment.details.reduce((sum, item) => sum + item.amount, 0);
        
        historyHTML += `
            <div class="history-item">
                <div class="history-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <div class="history-info">
                    <h4>Pembayaran ${payment.method}</h4>
                    <p>Total: Rp ${totalAmount.toLocaleString('id-ID')}</p>
                    <span class="history-date">${payment.formattedDate} • ${payment.formattedTime}</span>
                </div>
                <div class="history-amount">Rp ${totalAmount.toLocaleString('id-ID')}</div>
            </div>
        `;
    });
    
    historyList.innerHTML = historyHTML;
}

// Function to update recent activity in beranda
function updateRecentActivity() {
    const recentActivityList = document.getElementById('recent-activity-list');
    
    if (paymentHistory.length === 0) {
        recentActivityList.innerHTML = `
            <div class="activity-item">
                <div class="activity-icon">
                    <i class="fas fa-info-circle"></i>
                </div>
                <div class="activity-info">
                    <p>Belum ada aktivitas pembayaran</p>
                    <span class="activity-date">Mulai pembayaran pertama Anda</span>
                </div>
                <div class="activity-amount">-</div>
            </div>
        `;
        return;
    }
    
    // Show only the most recent payment
    const latestPayment = paymentHistory[0];
    const totalAmount = latestPayment.details.reduce((sum, item) => sum + item.amount, 0);
    
    recentActivityList.innerHTML = `
        <div class="activity-item">
            <div class="activity-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <div class="activity-info">
                <p>Pembayaran ${latestPayment.method}</p>
                <span class="activity-date">${latestPayment.formattedDate}</span>
            </div>
            <div class="activity-amount">Rp ${totalAmount.toLocaleString('id-ID')}</div>
        </div>
    `;
}

// Function to view payment history from success screen
function viewPaymentHistory() {
    showScreen('riwayat-screen');
}

// Function to show change PIN form
function showChangePinForm() {
    showScreen('change-pin-screen');
}

// Function to handle PIN change
function handleChangePin(event) {
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    const currentPin = formData.get('currentPin');
    const newPin = formData.get('newPin');
    const confirmPin = formData.get('confirmPin');
    
    // Validate current PIN
    if (currentPin !== userData.pin) {
        showToast('PIN saat ini tidak sesuai!');
        return;
    }
    
    // Validate new PIN length
    if (newPin.length !== 6) {
        showToast('PIN baru harus 6 digit!');
        return;
    }
    
    // Validate PIN confirmation
    if (newPin !== confirmPin) {
        showToast('Konfirmasi PIN tidak sesuai!');
        return;
    }
    
    // Validate PIN format (must be numeric)
    if (!/^\d{6}$/.test(newPin)) {
        showToast('PIN hanya boleh berisi angka!');
        return;
    }
    
    // Show loading state
    const submitBtn = event.target.querySelector('button[type="submit"]');
    showLoading(submitBtn);
    
    // Simulate PIN change process
    setTimeout(() => {
        // Update user data
        userData.pin = newPin;
        
        // Update PIN display in security screen
        const pinDisplay = document.querySelector('.pin-display');
        if (pinDisplay) {
            pinDisplay.textContent = '••••••';
        }
        
        // Show success message
        showToast('PIN berhasil diubah!');
        
        // Navigate back to security screen
        setTimeout(() => {
            showScreen('security-screen');
            
            // Clear form fields
            event.target.reset();
        }, 1000);
    }, 1500);
}

// Function to handle security settings
function handleSecuritySettings() {
    // Add event listeners for toggle switches
    const twoFactorToggle = document.getElementById('two-factor-toggle');
    const biometricToggle = document.getElementById('biometric-toggle');
    const autolockToggle = document.getElementById('autolock-toggle');
    
    if (twoFactorToggle) {
        twoFactorToggle.addEventListener('change', function() {
            if (this.checked) {
                showToast('Verifikasi 2 langkah diaktifkan');
            } else {
                showToast('Verifikasi 2 langkah dinonaktifkan');
            }
        });
    }
    
    if (biometricToggle) {
        biometricToggle.addEventListener('change', function() {
            if (this.checked) {
                showToast('Login biometrik diaktifkan');
            } else {
                showToast('Login biometrik dinonaktifkan');
            }
        });
    }
    
    if (autolockToggle) {
        autolockToggle.addEventListener('change', function() {
            if (this.checked) {
                showToast('Auto-lock diaktifkan');
            } else {
                showToast('Auto-lock dinonaktifkan');
            }
        });
    }
}

// Function to handle bill payment
function handleBillPayment() {
    // Add your bill payment logic here
    showScreen('payment-method-screen');
}

// Function to validate form inputs
function validateForm(formData) {
    const errors = [];
    
    if (!formData.get('nama') || formData.get('nama').trim() === '') {
        errors.push('Nama harus diisi');
    }
    
    if (!formData.get('kelas') || formData.get('kelas').trim() === '') {
        errors.push('Kelas harus dipilih');
    }
    
    if (!formData.get('nomorHP') || formData.get('nomorHP').trim() === '') {
        errors.push('Nomor HP harus diisi');
    }
    
    if (!formData.get('pin') || formData.get('pin').length < 4) {
        errors.push('PIN minimal 4 karakter');
    }
    
    return errors;
}

function validateGmailForm(formData) {
    const errors = [];
    
    if (!formData.get('email') || formData.get('email').trim() === '') {
        errors.push('Email Gmail harus diisi');
    }
    
    if (!formData.get('password') || formData.get('password').trim() === '') {
        errors.push('Password harus diisi');
    }
    
    return errors;
}

function validateFacebookForm(formData) {
    const errors = [];
    
    if (!formData.get('email') || formData.get('email').trim() === '') {
        errors.push('Email/Telepon harus diisi');
    }
    
    if (!formData.get('password') || formData.get('password').trim() === '') {
        errors.push('Password harus diisi');
    }
    
    return errors;
}

function validateSignupForm(formData) {
    const errors = [];

    if (!formData.get('nama') || formData.get('nama').trim() === '') {
        errors.push('Nama harus diisi');
    }

    if (!formData.get('email') || formData.get('email').trim() === '') {
        errors.push('Email harus diisi');
    }

    if (!formData.get('kelas') || formData.get('kelas').trim() === '') {
        errors.push('Kelas harus dipilih');
    }

    if (!formData.get('nomorHP') || formData.get('nomorHP').trim() === '') {
        errors.push('Nomor HP harus diisi');
    }

    if (!formData.get('pin') || formData.get('pin').length !== 6) {
        errors.push('PIN harus 6 digit');
    }

    if (!formData.get('confirmPin') || formData.get('confirmPin').trim() === '') {
        errors.push('Konfirmasi PIN harus diisi');
    }

    if (formData.get('pin') !== formData.get('confirmPin')) {
        errors.push('PIN dan konfirmasi PIN tidak sesuai');
    }

    if (!formData.get('agreeTerms')) {
        errors.push('Anda harus menyetujui syarat dan ketentuan');
    }

    return errors;
}

// Function to show error messages
function showErrors(errors) {
    // Remove existing error messages
    const existingErrors = document.querySelectorAll('.error-message');
    existingErrors.forEach(error => error.remove());
    
    // Show new error messages
    errors.forEach(error => {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.color = '#FF3B30';
        errorDiv.style.fontSize = '14px';
        errorDiv.style.marginTop = '5px';
        errorDiv.style.textAlign = 'left';
        errorDiv.textContent = error;
        
        // Find the appropriate input field to show the error
        const inputFields = document.querySelectorAll('.input-field');
        inputFields.forEach(input => {
            if (input.placeholder.toLowerCase().includes(error.toLowerCase().split(' ')[0])) {
                input.parentNode.appendChild(errorDiv);
            }
        });
    });
}

// Function to clear error messages
function clearErrors() {
    const errors = document.querySelectorAll('.error-message');
    errors.forEach(error => error.remove());
}

// Function to show toast messages
function showToast(message) {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #333;
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        font-size: 14px;
        z-index: 1000;
        animation: slideDown 0.3s ease-out;
    `;
    
    // Add animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideDown {
            from { transform: translateX(-50%) translateY(-100%); opacity: 0; }
            to { transform: translateX(-50%) translateY(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    // Add toast to page
    document.body.appendChild(toast);
    
    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideUp 0.3s ease-out';
        toast.style.cssText += `
            @keyframes slideUp {
                from { transform: translateX(-50%) translateY(0); opacity: 1; }
                to { transform: translateX(-50%) translateY(-100%); opacity: 0; }
            }
        `;
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// Function to simulate loading states
function showLoading(button) {
    const originalText = button.textContent;
    button.textContent = 'Loading...';
    button.disabled = true;
    
    setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
    }, 2000);
}

// Function to handle back button navigation
function goBack() {
    // You can implement a more sophisticated back navigation here
    // For now, we'll go back to the previous screen based on context
    const currentScreen = document.querySelector('.screen.active');
    if (currentScreen.id === 'payment-method-screen' || currentScreen.id === 'bill-detail-screen') {
        showScreen('beranda-screen');
    } else if (currentScreen.id === 'gmail-login-screen' || currentScreen.id === 'facebook-login-screen') {
        showScreen('login-screen');
    } else if (currentScreen.id === 'login-screen') {
        showScreen('onboarding-screen');
    }
}

// Add event listeners when the document is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add form submit event listeners
    const loginForm = document.getElementById('login-form');
    const gmailForm = document.getElementById('gmail-form');
    const facebookForm = document.getElementById('facebook-form');
    const changePinForm = document.getElementById('change-pin-form');
    const signupForm = document.getElementById('signup-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    if (gmailForm) {
        gmailForm.addEventListener('submit', handleGmailLogin);
    }
    if (facebookForm) {
        facebookForm.addEventListener('submit', handleFacebookLogin);
    }
    if (changePinForm) {
        changePinForm.addEventListener('submit', handleChangePin);
    }
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    // Add click event listeners for payment methods
    const paymentItems = document.querySelectorAll('.payment-item');
    paymentItems.forEach(item => {
        item.addEventListener('click', function() {
            const method = this.querySelector('.payment-title').textContent;
            selectPaymentMethod(method);
        });
    });
    
    // Initialize the app with onboarding screen
    showScreen('onboarding-screen');
    
    // Initialize security settings
    handleSecuritySettings();
    
    // Add smooth scrolling for better UX
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Add input focus effects
    const inputs = document.querySelectorAll('.input-field');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.borderColor = '#007AFF';
            this.style.backgroundColor = 'white';
        });
        
        input.addEventListener('blur', function() {
            this.style.borderColor = '#E0E0E0';
            this.style.backgroundColor = '#F8F8F8';
        });
        
        input.addEventListener('input', function() {
            clearErrors();
        });
    });
});

// Add keyboard navigation support
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        goBack();
    }
});

// Add touch gesture support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(event) {
    touchStartX = event.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(event) {
    touchEndX = event.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - could be used for next screen
            console.log('Swiped left');
        } else {
            // Swipe right - could be used for back navigation
            goBack();
        }
    }
}

// Function to handle responsive design
function handleResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    // Adjust layout for different screen sizes
    if (width < 480) {
        // Mobile layout adjustments
        document.body.style.fontSize = '14px';
    } else if (width < 768) {
        // Tablet layout adjustments
        document.body.style.fontSize = '16px';
    } else {
        // Desktop layout adjustments
        document.body.style.fontSize = '18px';
    }
}

// Add resize event listener
window.addEventListener('resize', handleResize);

// Initialize responsive design
handleResize();

// Add mobile-specific features
function addMobileFeatures() {
    // Add touch feedback for buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        button.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Add haptic feedback simulation
    function simulateHapticFeedback() {
        // This is a simulation - real haptic feedback requires native mobile app
        if (navigator.vibrate) {
            navigator.vibrate(50);
        }
    }
    
    // Add haptic feedback to important actions
    const importantButtons = document.querySelectorAll('.btn-primary, .nav-item');
    importantButtons.forEach(button => {
        button.addEventListener('click', simulateHapticFeedback);
    });
}

// Initialize mobile features
addMobileFeatures();
