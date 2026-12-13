function displayVisitMessage() {
    const lastVisitKey = 'lastVisitDate';
    const currentVisit = Date.now();
    const lastVisit = localStorage.getItem(lastVisitKey);
    
    let message = '';
    
    if (!lastVisit) {
        // First visit
        message = 'Welcome! Let us know if you have any questions.';
    } else {
        // Calculate days between visits
        const timeDifference = currentVisit - parseInt(lastVisit);
        const daysDifference = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
        
        if (daysDifference < 1) {
            // Less than a day
            message = 'Back so soon! Awesome!';
        } else {
            // Multiple days or more
            const dayText = daysDifference === 1 ? 'day' : 'days';
            message = `You last visited ${daysDifference} ${dayText} ago.`;
        }
    }
    
    // Display the message
    displayMessage(message);
    
    // Store current visit date
    localStorage.setItem(lastVisitKey, currentVisit);
}

function displayMessage(message) {
    // Create message container if it doesn't exist
    let messageContainer = document.getElementById('visit-message');
    
    if (!messageContainer) {
        messageContainer = document.createElement('div');
        messageContainer.id = 'visit-message';
        messageContainer.className = 'visit-message';
        
        // Insert at the top of main content
        const main = document.querySelector('main');
        if (main) {
            main.insertBefore(messageContainer, main.firstChild);
        }
    }
    
    messageContainer.innerHTML = `
        <div class="message-content">
            <p>${message}</p>
            <button class="close-message" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
}

// Run when DOM is loaded
document.addEventListener('DOMContentLoaded', displayVisitMessage);
