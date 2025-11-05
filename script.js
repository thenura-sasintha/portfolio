document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Mobile Menu Functionality (Bug Fixes applied) ---
    const burger = document.getElementById('burger-menu');
    const nav = document.querySelector('.nav-links');

    const navToggle = () => {
        // Toggle the 'nav-active' class on the ul to show/hide the menu
        nav.classList.toggle('nav-active');
        // Toggle the 'toggle' class on the burger icon for the 'X' animation
        burger.classList.toggle('toggle');
        // Prevent body scrolling when menu is open
        document.body.style.overflow = nav.classList.contains('nav-active') ? 'hidden' : 'auto';
    };

    if (burger) {
        burger.addEventListener('click', navToggle);
    }
    
    // Close menu when a link is clicked
    if (nav) {
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', navToggle);
        });
    }

    // --- 2. Modal/Popup Functionality (Mobile Bug Fixes applied) ---
    const modal = document.getElementById('mediaModal');
    const closeBtn = document.querySelector('.close-btn');
    const modalContentContainer = document.querySelector('.modal-content-container');
    const galleryItems = document.querySelectorAll('.gallery-item');

    // Function to close the modal
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scrolling

        // Stop video playback when closing
        const videoElement = modalContentContainer.querySelector('video');
        if (videoElement) {
            videoElement.pause();
            videoElement.currentTime = 0;
        }
    };

    // Function to open the modal
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const mediaType = item.getAttribute('data-type');
            const mediaSrc = item.getAttribute('data-src');

            // Clear previous content
            modalContentContainer.innerHTML = ''; 

            if (mediaType === 'image') {
                const img = document.createElement('img');
                img.src = mediaSrc;
                modalContentContainer.appendChild(img);
            } else if (mediaType === 'video') {
                const video = document.createElement('video');
                video.src = mediaSrc;
                video.controls = true; 
                video.autoplay = true; 
                video.loop = true; 
                modalContentContainer.appendChild(video);
            }

            modal.classList.add('active'); // Use CSS class for display/transition
            document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
        });
    });

    // Close listeners
    closeBtn.addEventListener('click', closeModal);

    // Close when the user clicks anywhere outside of the content container (the dark background)
    modal.addEventListener('click', (event) => {
        // Check if the click target is the modal itself (the dark overlay), not the content inside
        if (event.target.id === 'mediaModal') {
            closeModal();
        }
    });

    // Close when the ESC key is pressed
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
});