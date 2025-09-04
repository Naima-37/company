// serives page slider
// Force clients slider to always scroll horizontally
document.addEventListener('DOMContentLoaded', function() {
    const clientsContainer = document.querySelector('.clients-slider .clients-container');
    if (clientsContainer) {
        let scrollPosition = 0;
        const scrollSpeed = 1;
        function scrollClients() {
            scrollPosition += scrollSpeed;
            if (scrollPosition >= clientsContainer.scrollWidth / 2) {
                scrollPosition = 0;
            }
            clientsContainer.style.transform = `translateX(-${scrollPosition}px)`;
        }
        setInterval(scrollClients, 30);
        // Pause on hover
        clientsContainer.addEventListener('mouseenter', function() {
            scrollSpeed = 0;
        });
        clientsContainer.addEventListener('mouseleave', function() {
            scrollSpeed = 1;
        });
    }
});
