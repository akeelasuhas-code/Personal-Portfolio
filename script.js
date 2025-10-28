// --- 1. UTILITY FUNCTIONS ---

/**
 * Copies text to the clipboard.
 * This method is reliable in most browser environments.
 * @param {string} text The string to copy.
 */
function copyToClipboard(text) {
    const el = document.createElement('textarea');
    el.value = text;
    // Set position to fix scrolling issue on mobile
    el.setAttribute('readonly', '');
    el.style.position = 'absolute';
    el.style.left = '-9999px';
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    console.log(`Copied phone number to clipboard.`); 
}

// Make copyToClipboard globally accessible via the button's onclick
window.copyToClipboard = copyToClipboard;


// --- 2. F1 SURPRISE LOGIC (Applicable to skills.html) ---

function attachF1Listener() {
    const f1TriggerButton = document.getElementById('f1-trigger');
    const f1CarContainer = document.getElementById('f1-surprise-container');

    if (!f1TriggerButton || !f1CarContainer) return;

    let f1SurpriseShown = false;

    f1TriggerButton.addEventListener('click', () => {
        if (!f1SurpriseShown) {
            // Show surprise
            f1CarContainer.classList.add('active');
            f1SurpriseShown = true;
            f1TriggerButton.textContent = "Surprise! 🏎️ (Click to Hide)";
        } else {
            // Hide surprise
            f1CarContainer.classList.remove('active');
            f1SurpriseShown = false;
            f1TriggerButton.textContent = "Click for Surprise! 🎁";
        }
    });
}


// --- 3. PAGE INITIALIZATION (Handles Splash Screen) ---

function initializePage() {
    const mainContent = document.getElementById('main-content');
    const splashScreen = document.getElementById('splash-screen');
    
    // 3.8 second timer to hide splash screen and show main content smoothly
    if (splashScreen && mainContent) {
        setTimeout(() => {
            splashScreen.style.display = 'none';
            // Remove Tailwind classes controlling initial opacity/delay
            mainContent.classList.remove('opacity-0');
            mainContent.classList.remove('delay-[3800ms]');
            // Add custom class for entry fade-in
            mainContent.style.opacity = '1'; 
        }, 3800); 
    }

    // Attach F1 listener if on the skills page
    if (document.getElementById('f1-trigger')) {
        attachF1Listener();
    }
}

document.addEventListener('DOMContentLoaded', initializePage);