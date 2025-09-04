// Review Slider Functionality
const slider = document.getElementById('reviewSlider');
const cards = slider ? Array.from(slider.getElementsByClassName('review-card')) : [];
const prevBtn = document.getElementById('prevReview');
const nextBtn = document.getElementById('nextReview');
const pagination = document.getElementById('reviewPagination');
let currentIndex = 0;
let visibleCards = getVisibleCards();

function getVisibleCards() {
    if (window.innerWidth < 600) return 1;
    if (window.innerWidth < 900) return 2;
    return 3;
}

function updateSlider() {
    visibleCards = getVisibleCards();
    // Clamp currentIndex if needed
    if (currentIndex > cards.length - visibleCards) {
        currentIndex = Math.max(0, cards.length - visibleCards);
    }
    cards.forEach((card, i) => {
        card.style.display = (i >= currentIndex && i < currentIndex + visibleCards) ? 'flex' : 'none';
    });
    updatePagination();
}

function updatePagination() {
    if (!pagination) return;
    pagination.innerHTML = '';
    for (let i = 0; i <= cards.length - visibleCards; i++) {
        const dot = document.createElement('span');
        dot.className = 'review-dot' + (i === currentIndex ? ' active' : '');
        dot.addEventListener('click', () => {
            currentIndex = i;
            updateSlider();
        });
        pagination.appendChild(dot);
    }
}

if (prevBtn && nextBtn && cards.length) {
    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }
    });
    nextBtn.addEventListener('click', () => {
        if (currentIndex < cards.length - visibleCards) {
            currentIndex++;
            updateSlider();
        }
    });
    window.addEventListener('resize', updateSlider);
    updateSlider();
}

// Star Rating in Review Form
const starRating = document.getElementById('starRating');
let selectedStars = 0;
if (starRating) {
    const stars = Array.from(starRating.getElementsByClassName('fa-star'));
    starRating.addEventListener('mouseover', function(e) {
        if (e.target.dataset.value) {
            highlightStars(e.target.dataset.value);
        }
    });
    starRating.addEventListener('mouseout', function() {
        highlightStars(selectedStars);
    });
    starRating.addEventListener('click', function(e) {
        if (e.target.dataset.value) {
            selectedStars = parseInt(e.target.dataset.value);
            highlightStars(selectedStars);
        }
    });
    function highlightStars(count) {
        stars.forEach((star, i) => {
            if (i < count) {
                star.classList.add('fas');
                star.classList.remove('far');
            } else {
                star.classList.add('far');
                star.classList.remove('fas');
            }
        });
    }
    highlightStars(0);
}

// Review Form Submission
const reviewForm = document.getElementById('reviewForm');
if (reviewForm) {
    reviewForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('reviewName').value.trim();
        const email = document.getElementById('reviewEmail').value.trim();
        const descInput = document.getElementById('reviewDesc');
        let desc = descInput.value.trim();
        // Default description if empty
        if (!desc) {
            desc = 'No description provided, but the client was satisfied with the service.';
        }
        if (!selectedStars) {
            alert('Please select a star rating.');
            return;
        }
        // Simulate form submission (replace with backend call)
        alert('Thank you for your review!\n\nName: ' + name + '\nEmail: ' + email + '\nStars: ' + selectedStars + '\nDescription: ' + desc);
        reviewForm.reset();
        selectedStars = 0;
        if (starRating) {
            const stars = Array.from(starRating.getElementsByClassName('fa-star'));
            stars.forEach(star => {
                star.classList.add('far');
                star.classList.remove('fas');
            });
        }
    });
} 