// Hero Slider Functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.slider-dots .dot');

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove('active');
    if (i === index) {
      slide.classList.add('active');
    }
  });

  dots.forEach((dot, i) => {
    dot.classList.remove('active');
    if (i === index) {
      dot.classList.add('active');
    }
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

// Event Listeners
document.getElementById('nextBtn')?.addEventListener('click', nextSlide);
document.getElementById('prevBtn')?.addEventListener('click', prevSlide);

// Dot navigation
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    currentSlide = index;
    showSlide(currentSlide);
  });
});

// Auto slide every 5 seconds
setInterval(nextSlide, 5000);

// Product Card Interactions
const productCards = document.querySelectorAll('.product-card');
productCards.forEach(card => {
  card.addEventListener('click', () => {
    console.log('Product clicked');
    // Add to cart or navigate to product page
  });
});

// Category Card Interactions
const categoryCards = document.querySelectorAll('.category-card');
categoryCards.forEach(card => {
  card.addEventListener('click', () => {
    console.log('Category clicked');
    // Navigate to category page
  });
});

// Brand Card Interactions
const brandCards = document.querySelectorAll('.brand-card');
brandCards.forEach(card => {
  card.addEventListener('click', () => {
    console.log('Brand clicked');
    // Navigate to brand page
  });
});

// Search Functionality
const searchBtn = document.querySelector('.search-btn');
const searchInput = document.querySelector('.search-bar input');

searchBtn?.addEventListener('click', () => {
  const searchTerm = searchInput?.value;
  if (searchTerm) {
    console.log('Searching for:', searchTerm);
    // Implement search functionality
  }
});

searchInput?.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    const searchTerm = searchInput.value;
    if (searchTerm) {
      console.log('Searching for:', searchTerm);
      // Implement search functionality
    }
  }
});

// Cart Button
const cartBtn = document.querySelector('.btn-cart');
cartBtn?.addEventListener('click', () => {
  console.log('Cart clicked');
  // Open cart modal or navigate to cart page
});

// Sign In Button
const signInBtn = document.querySelector('.btn-signin');
signInBtn?.addEventListener('click', () => {
  console.log('Sign in clicked');
  // Open sign in modal or navigate to sign in page
});

// Smooth Scroll for View All Links
const viewAllLinks = document.querySelectorAll('.view-all');
viewAllLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    console.log('View all clicked');
    // Navigate to category page or load more products
  });
});

// Add animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe all sections
const sections = document.querySelectorAll('.products-section, .categories-section, .brands-section, .essentials-section');
sections.forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(20px)';
  section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(section);
});

console.log('MegaMart website loaded successfully!');