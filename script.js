 // Mobile menu toggle
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.style.display = mobileMenu.style.display === 'block' ? 'none' : 'block';
        });

        // Hero carousel functionality
        const images = document.querySelectorAll('.hero-image');
        const buttons = document.querySelectorAll('.carousel-dot');
        let currentIndex = 0;

        function showImage(index) {
            images.forEach(img => img.classList.remove('active'));
            buttons.forEach(btn => btn.classList.remove('active'));
            images[index].classList.add('active');
            buttons[index].classList.add('active');
        }

        buttons.forEach((button, index) => {
            button.addEventListener('click', () => {
                currentIndex = index;
                showImage(currentIndex);
            });
        });

        function nextImage() {
            currentIndex = (currentIndex + 1) % images.length;
            showImage(currentIndex);
        }

        setInterval(nextImage, 5000); // Change image every 5 seconds
        
        // Hide mobile menu on link click
        document.querySelectorAll('#mobile-menu a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.style.display = 'none';
            });
        });
 