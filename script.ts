// TypeScript version with type safety

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
  category: string;
}

interface Category {
  id: number;
  name: string;
  icon: string;
}

interface Brand {
  id: number;
  name: string;
  logo: string;
  discount: number;
  color: string;
}

// Hero Slider Class
class HeroSlider {
  private currentSlide: number = 0;
  private slides: NodeListOf<Element>;
  private dots: NodeListOf<Element>;
  private autoSlideInterval: number | null = null;

  constructor() {
    this.slides = document.querySelectorAll('.slide');
    this.dots = document.querySelectorAll('.slider-dots .dot');
    this.init();
  }

  private init(): void {
    this.setupEventListeners();
    this.startAutoSlide();
  }

  private setupEventListeners(): void {
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');

    nextBtn?.addEventListener('click', () => this.nextSlide());
    prevBtn?.addEventListener('click', () => this.prevSlide());

    this.dots.forEach((dot, index) => {
      dot.addEventListener('click', () => this.goToSlide(index));
    });
  }

  private showSlide(index: number): void {
    this.slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });

    this.dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  }

  public nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    this.showSlide(this.currentSlide);
  }

  public prevSlide(): void {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
    this.showSlide(this.currentSlide);
  }

  public goToSlide(index: number): void {
    this.currentSlide = index;
    this.showSlide(this.currentSlide);
  }

  private startAutoSlide(): void {
    this.autoSlideInterval = window.setInterval(() => this.nextSlide(), 5000);
  }

  public stopAutoSlide(): void {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
    }
  }
}

// Shopping Cart Class
class ShoppingCart {
  private items: Product[] = [];

  public addItem(product: Product): void {
    this.items.push(product);
    this.updateCartUI();
    console.log('Product added to cart:', product);
  }

  public removeItem(productId: number): void {
    this.items = this.items.filter(item => item.id !== productId);
    this.updateCartUI();
  }

  public getTotal(): number {
    return this.items.reduce((total, item) => total + item.price, 0);
  }

  public getItemCount(): number {
    return this.items.length;
  }

  private updateCartUI(): void {
    const cartBtn = document.querySelector('.btn-cart');
    if (cartBtn) {
      cartBtn.textContent = 🛒 Cart (${this.getItemCount()});
    }
  }
}

// Search Manager Class
class SearchManager {
  private searchInput: HTMLInputElement | null;
  private searchBtn: HTMLElement | null;

  constructor() {
    this.searchInput = document.querySelector('.search-bar input');
    this.searchBtn = document.querySelector('.search-btn');
    this.init();
  }

  private init(): void {
    this.searchBtn?.addEventListener('click', () => this.performSearch());
    this.searchInput?.addEventListener('keypress', (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        this.performSearch();
      }
    });
  }

  private performSearch(): void {
    const searchTerm = this.searchInput?.value.trim();
    if (searchTerm) {
      console.log('Searching for:', searchTerm);
      // Implement actual search logic here
      this.displaySearchResults(searchTerm);
    }
  }

  private displaySearchResults(term: string): void {
    // This would typically fetch and display search results
    console.log(Displaying results for: ${term});
  }
}

// Animation Observer Class
class AnimationObserver {
  private observer: IntersectionObserver;

  constructor() {
    const options: IntersectionObserverInit = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target as HTMLElement;
          target.style.opacity = '1';
          target.style.transform = 'translateY(0)';
        }
      });
    }, options);

    this.observeElements();
  }

  private observeElements(): void {
    const sections = document.querySelectorAll(
      '.products-section, .categories-section, .brands-section, .essentials-section'
    );

    sections.forEach(section => {
      const element = section as HTMLElement;
      element.style.opacity = '0';
      element.style.transform = 'translateY(20px)';
      element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      this.observer.observe(element);
    });
  }
}

// Product Manager Class
class ProductManager {
  private cart: ShoppingCart;

  constructor(cart: ShoppingCart) {
    this.cart = cart;
    this.init();
  }

  private init(): void {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
      card.addEventListener('click', () => {
        const product: Product = {
          id: index + 1,
          name: card.querySelector('h3')?.textContent || '',
          price: this.extractPrice(card.querySelector('.current-price')?.textContent || ''),
          originalPrice: this.extractPrice(card.querySelector('.original-price')?.textContent || ''),
          discount: 40,
          image: card.querySelector('img')?.src || '',
          category: 'smartphone'
        };
        this.handleProductClick(product);
      });
    });
  }

  private extractPrice(priceText: string): number {
    return parseInt(priceText.replace(/[^0-9]/g, '')) || 0;
  }

  private handleProductClick(product: Product): void {
    console.log('Product clicked:', product);
    // You could show a modal, navigate to product page, or add to cart
    // this.cart.addItem(product);
  }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  const slider = new HeroSlider();
  const cart = new ShoppingCart();
  const searchManager = new SearchManager();
  const animationObserver = new AnimationObserver();
  const productManager = new ProductManager(cart);

  // Sign In Button Handler
  const signInBtn = document.querySelector('.btn-signin');
  signInBtn?.addEventListener('click', () => {
    console.log('Sign in clicked');
    // Open sign in modal or navigate to sign in page
  });

  // Cart Button Handler
  const cartBtn = document.querySelector('.btn-cart');
  cartBtn?.addEventListener('click', () => {
    console.log('Cart clicked - Items:', cart.getItemCount());
    // Open cart modal or navigate to cart page
  });

  console.log('MegaMart TypeScript application initialized successfully!');
});

// Export classes for potential use in other modules
export { HeroSlider, ShoppingCart, SearchManager, AnimationObserver, ProductManager };