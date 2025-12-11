// Slide Navigation
const slides = document.querySelectorAll('.slide');
const navDots = document.querySelectorAll('.nav-dot');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
let currentSlide = 0;

function showSlide(index) {
    // Hide all slides
    slides.forEach(slide => slide.classList.remove('active'));
    navDots.forEach(dot => dot.classList.remove('active'));
    
    // Show current slide
    slides[index].classList.add('active');
    navDots[index].classList.add('active');
    currentSlide = index;
    
    // Update URL hash
    window.location.hash = `slide-${index}`;
}

// Navigation dots
navDots.forEach((dot, index) => {
    dot.addEventListener('click', () => showSlide(index));
});

// Arrow buttons
prevBtn.addEventListener('click', () => {
    if (currentSlide > 0) showSlide(currentSlide - 1);
});

nextBtn.addEventListener('click', () => {
    if (currentSlide < slides.length - 1) showSlide(currentSlide + 1);
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' && currentSlide > 0) showSlide(currentSlide - 1);
    if (e.key === 'ArrowRight' && currentSlide < slides.length - 1) showSlide(currentSlide + 1);
    if (e.key === 'Home') showSlide(0);
    if (e.key === 'End') showSlide(slides.length - 1);
});

// Touch swipe for mobile
let startX = 0;
document.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
});

document.addEventListener('touchend', e => {
    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;
    
    if (Math.abs(diff) > 50) {
        if (diff > 0 && currentSlide < slides.length - 1) {
            showSlide(currentSlide + 1);
        } else if (diff < 0 && currentSlide > 0) {
            showSlide(currentSlide - 1);
        }
    }
});

// Handle URL hash on load
window.addEventListener('load', () => {
    const hash = window.location.hash;
    if (hash) {
        const slideIndex = parseInt(hash.split('-')[1]);
        if (!isNaN(slideIndex)) {
            showSlide(slideIndex);
        }
    }
});

// Portfolio Category Switching & Enhanced Modal
document.addEventListener('DOMContentLoaded', function() {
    // Category buttons
    const categoryBtns = document.querySelectorAll('.category-btn');
    const galleryCategories = document.querySelectorAll('.gallery-category');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            
            // Update active button
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Show selected category
            galleryCategories.forEach(cat => {
                cat.classList.remove('active');
                if (cat.id === category) {
                    cat.classList.add('active');
                }
            });
        });
    });
    
    // Enhanced Image Modal Functionality
    let currentGalleryItems = [];
    let currentIndex = 0;
    
    // Create enhanced modal
    const imageModal = document.createElement('div');
    imageModal.className = 'image-modal';
    imageModal.innerHTML = `
        <button class="modal-close">×</button>
        <div class="modal-container">
            <div class="modal-nav">
                <button class="modal-prev">‹</button>
                <button class="modal-next">›</button>
            </div>
            <img class="modal-content" src="" alt="">
            <div class="modal-caption"></div>
        </div>
    `;
    document.body.appendChild(imageModal);
    
    const modalImg = imageModal.querySelector('.modal-content');
    const modalCaption = imageModal.querySelector('.modal-caption');
    const modalClose = imageModal.querySelector('.modal-close');
    const modalPrev = imageModal.querySelector('.modal-prev');
    const modalNext = imageModal.querySelector('.modal-next');
    
    // Function to open modal with specific image
    function openModal(index, items) {
        if (items.length === 0) return;
        
        currentGalleryItems = items;
        currentIndex = index;
        
        const currentItem = items[currentIndex];
        modalImg.src = currentItem.img.src;
        modalImg.alt = currentItem.img.alt;
        modalCaption.textContent = currentItem.caption;
        
        // Deteksi orientasi gambar
        modalImg.classList.remove('vertical', 'horizontal');
        const tempImage = new Image();
        tempImage.src = currentItem.img.src;
        tempImage.onload = function() {
            if (this.height > this.width) {
                modalImg.classList.add('vertical');
            } else {
                modalImg.classList.add('horizontal');
            }
        };
        
        imageModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    // Function to show next image
    function showNextImage() {
        if (currentGalleryItems.length === 0) return;
        
        currentIndex = (currentIndex + 1) % currentGalleryItems.length;
        const nextItem = currentGalleryItems[currentIndex];
        
        modalImg.src = nextItem.img.src;
        modalImg.alt = nextItem.img.alt;
        modalCaption.textContent = nextItem.caption;
        
        // Deteksi orientasi gambar baru
        modalImg.classList.remove('vertical', 'horizontal');
        const tempImage = new Image();
        tempImage.src = nextItem.img.src;
        tempImage.onload = function() {
            if (this.height > this.width) {
                modalImg.classList.add('vertical');
            } else {
                modalImg.classList.add('horizontal');
            }
        };
    }
    
    // Function to show previous image
    function showPrevImage() {
        if (currentGalleryItems.length === 0) return;
        
        currentIndex = (currentIndex - 1 + currentGalleryItems.length) % currentGalleryItems.length;
        const prevItem = currentGalleryItems[currentIndex];
        
        modalImg.src = prevItem.img.src;
        modalImg.alt = prevItem.img.alt;
        modalCaption.textContent = prevItem.caption;
        
        // Deteksi orientasi gambar baru
        modalImg.classList.remove('vertical', 'horizontal');
        const tempImage = new Image();
        tempImage.src = prevItem.img.src;
        tempImage.onload = function() {
            if (this.height > this.width) {
                modalImg.classList.add('vertical');
            } else {
                modalImg.classList.add('horizontal');
            }
        };
    }
    
    // Collect all gallery items from all categories
    const allGalleryItems = [];
    
    galleryCategories.forEach(category => {
        const categoryId = category.id;
        const items = Array.from(category.querySelectorAll('.gallery-item')).map((item, index) => {
            return {
                img: item.querySelector('.gallery-image'),
                caption: item.querySelector('.gallery-caption').textContent,
                category: categoryId,
                index: index
            };
        });
        
        items.forEach(item => {
            item.img.addEventListener('click', () => {
                // Get all images from active category
                const activeCategory = document.querySelector('.gallery-category.active');
                const activeItems = Array.from(activeCategory.querySelectorAll('.gallery-item')).map((activeItem, idx) => {
                    return {
                        img: activeItem.querySelector('.gallery-image'),
                        caption: activeItem.querySelector('.gallery-caption').textContent,
                        category: activeCategory.id,
                        index: idx
                    };
                });
                
                // Find index of clicked image in active category
                const clickedIndex = activeItems.findIndex(activeItem => 
                    activeItem.img.src === item.img.src
                );
                
                openModal(clickedIndex, activeItems);
            });
        });
        
        allGalleryItems.push(...items);
    });
    
    // Modal navigation
    modalNext.addEventListener('click', showNextImage);
    modalPrev.addEventListener('click', showPrevImage);
    
    // Swipe navigation for modal on mobile
    let modalStartX = 0;
    let modalEndX = 0;
    
    imageModal.addEventListener('touchstart', e => {
        modalStartX = e.touches[0].clientX;
    });
    
    imageModal.addEventListener('touchend', e => {
        modalEndX = e.changedTouches[0].clientX;
        const diff = modalStartX - modalEndX;
        
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                // Swipe left - next image
                showNextImage();
            } else {
                // Swipe right - previous image
                showPrevImage();
            }
        }
    });
    
    // Keyboard navigation for modal
    document.addEventListener('keydown', (e) => {
        if (!imageModal.classList.contains('active')) return;
        
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            showNextImage();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            showPrevImage();
        }
    });
    
    // Close modal
    modalClose.addEventListener('click', () => {
        imageModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        currentGalleryItems = [];
        currentIndex = 0;
    });
    
    // Close modal when clicking outside image
    imageModal.addEventListener('click', (e) => {
        if (e.target === imageModal) {
            imageModal.classList.remove('active');
            document.body.style.overflow = 'auto';
            currentGalleryItems = [];
            currentIndex = 0;
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && imageModal.classList.contains('active')) {
            imageModal.classList.remove('active');
            document.body.style.overflow = 'auto';
            currentGalleryItems = [];
            currentIndex = 0;
        }
    });
    
    // Initialize first category as active
    const firstCategory = document.querySelector('.gallery-category');
    if (firstCategory) {
        firstCategory.classList.add('active');
    }
});