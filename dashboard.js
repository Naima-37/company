// Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all dashboard functionality
    initDashboard();
});

function initDashboard() {
    // Initialize theme toggle
    initThemeToggle();
    
    // Initialize sidebar toggle
    initSidebarToggle();
    
    // Initialize notification dropdown
    initNotificationDropdown();
    
    // Initialize profile dropdown
    initProfileDropdown();
    
    // Initialize navigation
    initNavigation();
    
    // Initialize banner/slider
    initBannerSlider();
    
    // Add fade-in animation to dashboard cards
    animateDashboardCards();
}

// Theme Toggle Functionality
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Check for saved theme preference or default to light theme
    const currentTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Add animation class
        themeToggle.classList.add('fade-in');
        setTimeout(() => {
            themeToggle.classList.remove('fade-in');
        }, 300);
    });
}

function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle.querySelector('i');
    
    if (theme === 'dark') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
}

// Sidebar Toggle Functionality
function initSidebarToggle() {
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    const footer = document.querySelector('.dashboard-footer');

    sidebarToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        if (window.innerWidth <= 768) {
            sidebar.classList.toggle('show');
        } else {
            sidebar.classList.toggle('collapsed');
            if (sidebar.classList.contains('collapsed')) {
                mainContent.style.marginLeft = '70px';
                footer.style.marginLeft = '70px';
            } else {
                mainContent.style.marginLeft = '280px';
                footer.style.marginLeft = '280px';
            }
            sidebar.classList.add('fade-in');
            setTimeout(() => {
                sidebar.classList.remove('fade-in');
            }, 300);
        }
    });

    // Mobile: Hide sidebar when clicking outside
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768 && !sidebar.contains(e.target) && e.target !== sidebarToggle) {
            sidebar.classList.remove('show');
        }
    });

    // On load, set sidebar state
    if (window.innerWidth <= 768) {
        sidebar.classList.remove('collapsed');
        sidebar.classList.remove('show');
        mainContent.style.marginLeft = '0';
        footer.style.marginLeft = '0';
    } else {
        sidebar.classList.remove('show');
        mainContent.style.marginLeft = sidebar.classList.contains('collapsed') ? '70px' : '280px';
        footer.style.marginLeft = sidebar.classList.contains('collapsed') ? '70px' : '280px';
    }

    // On resize, update sidebar state
    window.addEventListener('resize', function() {
        if (window.innerWidth <= 768) {
            sidebar.classList.remove('collapsed');
            sidebar.classList.remove('show');
            mainContent.style.marginLeft = '0';
            footer.style.marginLeft = '0';
        } else {
            sidebar.classList.remove('show');
            mainContent.style.marginLeft = sidebar.classList.contains('collapsed') ? '70px' : '280px';
            footer.style.marginLeft = sidebar.classList.contains('collapsed') ? '70px' : '280px';
        }
    });
}

// Notification Dropdown Functionality
function initNotificationDropdown() {
    const notificationBtn = document.getElementById('notificationBtn');
    const notificationDropdown = document.getElementById('notificationDropdown');
    
    notificationBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        notificationDropdown.classList.toggle('show');
        
        // Add animation
        if (notificationDropdown.classList.contains('show')) {
            notificationDropdown.classList.add('fade-in');
        }
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!notificationBtn.contains(e.target) && !notificationDropdown.contains(e.target)) {
            notificationDropdown.classList.remove('show');
        }
    });
    
    // Handle notification item clicks
    const notificationItems = document.querySelectorAll('.notification-item');
    notificationItems.forEach(item => {
        item.addEventListener('click', function() {
            // Mark as read
            this.style.opacity = '0.6';
            
            // Update notification count
            updateNotificationCount();
        });
    });
}

function updateNotificationCount() {
    const badge = document.querySelector('.notification-badge');
    const unreadNotifications = document.querySelectorAll('.notification-item:not([style*=\"opacity: 0.6\"])').length;
    // Show 9+ if more than 9
    if (unreadNotifications > 9) {
        badge.textContent = '9+';
        badge.style.display = 'block';
    } else if (unreadNotifications > 0) {
        badge.textContent = unreadNotifications;
        badge.style.display = 'block';
    } else {
        badge.style.display = 'none';
    }
}

// Profile Dropdown Functionality
function initProfileDropdown() {
    const profileBtn = document.getElementById('profileBtn');
    const profileDropdown = document.getElementById('profileDropdown');
    
    profileBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        profileDropdown.classList.toggle('show');
        
        // Add animation
        if (profileDropdown.classList.contains('show')) {
            profileDropdown.classList.add('fade-in');
        }
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!profileBtn.contains(e.target) && !profileDropdown.contains(e.target)) {
            profileDropdown.classList.remove('show');
        }
    });
    
    // Handle profile menu item clicks
    const profileMenuItems = document.querySelectorAll('.profile-menu-item');
    profileMenuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const action = this.getAttribute('href').substring(1);
            
            switch(action) {
                case 'settings':
                    showMessage('Settings page will open here');
                    break;
                case 'change-password':
                    showMessage('Change password form will open here');
                    break;
                case 'contact-us':
                    showMessage('Contact form will open here');
                    break;
                case 'logout':
                    confirmLogout();
                    break;
                default:
                    console.log('Action:', action);
            }
            
            // Close dropdown
            profileDropdown.classList.remove('show');
        });
    });
}

// Banner/Slider Functionality
function initBannerSlider() {
    // Check if banner should be shown (you can modify this logic)
    const shouldShowBanner = checkIfBannerShouldShow();
    
    if (shouldShowBanner) {
        showBanner();
    }
}

function checkIfBannerShouldShow() {
    // Check if there's an active offer/sale
    // You can modify this logic based on your requirements
    const currentDate = new Date();
    const offerStartDate = new Date('2024-01-01');
    const offerEndDate = new Date('2024-12-31');
    
    // Check if banner was previously closed
    const bannerClosed = localStorage.getItem('bannerClosed');
    
    return currentDate >= offerStartDate && currentDate <= offerEndDate && !bannerClosed;
}

function showBanner() {
    const bannerSection = document.getElementById('bannerSection');
    if (bannerSection) {
        bannerSection.style.display = 'block';
        bannerSection.classList.add('fade-in');
    }
}

function hideBanner() {
    const bannerSection = document.getElementById('bannerSection');
    if (bannerSection) {
        bannerSection.classList.remove('fade-in');
        bannerSection.style.display = 'none';
        // Remember that banner was closed
        localStorage.setItem('bannerClosed', 'true');
    }
}

// Clickable Cards Navigation Functions
function navigateToProjects(type) {
    // You can modify these URLs based on your actual pages
    const projectPages = {
        'all': 'project.html',
        'in-process': 'active-project.html',
        'complete': 'showcase.html'
    };
    
    const targetPage = projectPages[type];
    if (targetPage) {
        showMessage(`Navigating to ${type} projects page...`);
        // Uncomment the line below when you have the actual pages
        // window.location.href = targetPage;
    }
}

function navigateToProjectUpdates() {
    showMessage('Navigating to project updates page...');
    // Uncomment the line below when you have the actual page
    // window.location.href = 'project-updates.html';
}

// Navigation Functionality
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.parentElement.classList.remove('active'));
            
            // Add active class to clicked link
            this.parentElement.classList.add('active');
            
            // Get the section to show
            const section = this.getAttribute('href').substring(1);
            showNavigationContent(section);
        });
    });
}

function showNavigationContent(section) {
    // You can implement different content for each section
    console.log('Showing content for section:', section);
    showMessage(`Loading ${section} content...`);
}

function showMessage(message) {
    // Create a temporary message element
    const messageDiv = document.createElement('div');
    messageDiv.className = 'temp-message';
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--primary-blue);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(messageDiv);
    
    // Remove message after 3 seconds
    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 300);
    }, 3000);
}

function confirmLogout() {
    if (confirm('Are you sure you want to logout?')) {
        showMessage('Logging out...');
        // Add your logout logic here
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1000);
    }
}

function animateDashboardCards() {
    const cards = document.querySelectorAll('.dashboard-card');
    
    cards.forEach((card, index) => {
        // Add delay for staggered animation
        setTimeout(() => {
            card.classList.add('fade-in');
        }, index * 100);
    });
}

// Add CSS animations for messages
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize tooltips for better UX
function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.getAttribute('data-tooltip');
            tooltip.style.cssText = `
                position: absolute;
                background: rgba(0, 0, 0, 0.8);
                color: white;
                padding: 0.5rem;
                border-radius: 0.25rem;
                font-size: 0.875rem;
                z-index: 1000;
                pointer-events: none;
            `;
            
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 5 + 'px';
        });
        
        element.addEventListener('mouseleave', function() {
            const tooltip = document.querySelector('.tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });
}

// Handle window resize
window.addEventListener('resize', function() {
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    const footer = document.querySelector('.dashboard-footer');
    
    if (window.innerWidth <= 768) {
        sidebar.classList.add('collapsed');
        mainContent.style.marginLeft = '0';
        footer.style.marginLeft = '0';
    } else {
        if (!sidebar.classList.contains('collapsed')) {
            mainContent.style.marginLeft = '280px';
            footer.style.marginLeft = '280px';
        }
    }
});

// Initialize tooltips
initTooltips(); 