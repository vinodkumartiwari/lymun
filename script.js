document.addEventListener('DOMContentLoaded', () => {
    const blobs = document.querySelectorAll('.blob');
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    // Track mouse movement
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Animation loop for smooth easing
    function animate() {
        // Smooth easing: current position moves 5% closer to mouse position every frame
        currentX += (mouseX - currentX) * 0.05;
        currentY += (mouseY - currentY) * 0.05;

        blobs.forEach((blob, index) => {
            const speed = (index + 1) * 0.2; // Different speed for each blob for depth
            const xOffset = (currentX - window.innerWidth / 2) * speed;
            const yOffset = (currentY - window.innerHeight / 2) * speed;
            
            // Apply transform with a bit of extra lag for each blob
            blob.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        });

        requestAnimationFrame(animate);
    }

    animate();

    // Intersection Observer for reveal animations
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => observer.observe(el));
});
