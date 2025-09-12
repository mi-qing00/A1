// Tab Navigation Functionality
document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const panels = {
        'account': document.getElementById('account-panel'),
        'timetable': document.getElementById('timetable-panel'),
        'help': document.getElementById('help-panel')
    };

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Update active state
            tabButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-selected', 'false');
            });
            this.classList.add('active');
            this.setAttribute('aria-selected', 'true');
            
            // Scroll to target panel
            if (panels[targetTab]) {
                panels[targetTab].scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// FAQ Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
            } else {
                item.classList.add('active');
            }
        });
    });
});

// Settings Panel Toggle
document.addEventListener('DOMContentLoaded', function() {
    const settingsBtn = document.getElementById('settingsBtn');
    const settingsPanel = document.getElementById('settingsPanel');
    const cancelSettingsBtn = document.getElementById('cancelSettings');
    
    if (settingsBtn && settingsPanel) {
        settingsBtn.addEventListener('click', function() {
            const isVisible = settingsPanel.style.display !== 'none';
            
            if (isVisible) {
                settingsPanel.style.display = 'none';
                settingsBtn.classList.remove('active');
            } else {
                settingsPanel.style.display = 'block';
                settingsBtn.classList.add('active');
            }
        });
    }
    
    // Close settings panel when cancel button is clicked
    if (cancelSettingsBtn && settingsPanel) {
        cancelSettingsBtn.addEventListener('click', function() {
            settingsPanel.style.display = 'none';
            settingsBtn.classList.remove('active');
        });
    }
});



