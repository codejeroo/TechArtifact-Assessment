// Navigation smooth scroll functionality
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = {
        'About the Study': '.about-section',
        'Why Participate?': '.about-section',
        'Your Rights': '.participate-section',
        'Who Can Participate?': '.participate-section',
        'More Study Details': '.about-research-section',
        'About the Research Center:': '.about-research-section',
        'Study Location': '.study-location-section'
    };

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const linkText = this.textContent.trim();
            const targetSelector = sections[linkText];
            
            if (targetSelector) {
                const targetSection = document.querySelector(targetSelector);
                
                if (targetSection) {
                    // Scroll to the target section
                    targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    
                    // Update active link styling
                    navLinks.forEach(navLink => {
                        navLink.parentElement.classList.remove('active');
                    });
                    this.parentElement.classList.add('active');
                }
            }
        });
    });
});


