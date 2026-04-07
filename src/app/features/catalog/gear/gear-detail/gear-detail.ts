import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from '../../../../core/services/cart';
import { WishlistService } from '../../../../core/services/wishlist';
import { Card } from '../../../../shared/components/card/card';

@Component({
  selector: 'app-gear-detail',
  standalone: true,
  imports: [CommonModule, Card],
  templateUrl: './gear-detail.html',
  styleUrls: ['./gear-detail.css']
})
export class GearDetail implements OnInit {
  Math = Math;
  gear: any;
  quantity = 1;
  selectedSize = '';
  selectedColor = '';

  gears = [
    {
      id: 1,
      name: 'AGV K6 Helmet',
      brand: 'AGV',
      price: 25000,
      originalPrice: 27500,
      category: 'Helmet',
      type: 'Full Face',
      rating: 4.8,
      images: [
        'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=600&auto=format&fit=crop'
      ],
      description: 'The AGV K6 is a premium full-face helmet designed for professional riders. Features carbon fiber shell construction and advanced safety systems.',
      features: [
        'Carbon fiber shell for superior protection',
        'Emergency release system for quick removal',
        'Advanced ventilation system with 5 air intakes',
        'Anti-scratch visor with Pinlock Max Vision',
        'Removable and washable interior',
        'Weight: 1.4 kg'
      ],
      specifications: {
        'Shell Material': 'Carbon Fiber',
        'Certification': 'ECE 22.06, DOT',
        'Weight': '1.4 kg',
        'Ventilation': '5 air intakes, 2 rear extractors',
        'Visor': 'Anti-scratch with Pinlock',
        'Interior': 'Removable and washable'
      },
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      colors: [
        { name: 'Matt Black', hex: '#1f2937' },
        { name: 'White', hex: '#ffffff' },
        { name: 'Red', hex: '#dc2626' }
      ],
      inStock: true,
      stockQuantity: 15,
      warranty: '2 Years'
    },
    {
      id: 2,
      name: 'Shoei GT-Air II Helmet',
      brand: 'Shoei',
      price: 35000,
      originalPrice: 35000,
      category: 'Helmet',
      type: 'Full Face',
      rating: 4.9,
      images: [
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=600&auto=format&fit=crop'
      ],
      description: 'The Shoei GT-Air II offers unparalleled comfort and safety with multi-density EPS liner and advanced noise reduction technology.',
      features: [
        'Multi-density EPS liner for optimal protection',
        'Advanced noise reduction technology',
        'Fog-resistant CNS-1C visor',
        'Multi-layer EPS liner',
        'Cheek pads with ear pockets',
        'Weight: 1.6 kg'
      ],
      specifications: {
        'Shell Material': 'FIM Carbon',
        'Certification': 'ECE 22.06, DOT, SNELL',
        'Weight': '1.6 kg',
        'Ventilation': '6 air intakes',
        'Visor': 'CNS-1C with fog-resistant coating',
        'Interior': 'Multi-layer EPS with ear pockets'
      },
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Black', hex: '#1f2937' },
        { name: 'Anthracite', hex: '#374151' },
        { name: 'White', hex: '#ffffff' }
      ],
      inStock: true,
      stockQuantity: 8,
      warranty: '5 Years'
    },
    {
      id: 3,
      name: 'Alpinestars GP Plus R Boots',
      brand: 'Alpinestars',
      price: 28000,
      originalPrice: 32000,
      category: 'Boots',
      type: 'Racing',
      rating: 4.7,
      images: [
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?q=80&w=600&auto=format&fit=crop'
      ],
      description: 'Professional racing boots with advanced protection and comfort features designed for track and road use.',
      features: [
        'Microfiber upper with suede reinforcements',
        'Reinforced heel counter and toe box',
        'Anti-slip rubber sole with racing tread',
        'Replaceable heel and toe sliders',
        'Internal ankle protection',
        'CE certified to EN 13634:2017'
      ],
      specifications: {
        'Material': 'Microfiber with suede',
        'Certification': 'CE EN 13634:2017',
        'Closure': 'Speed lacing system',
        'Sole': 'Anti-slip rubber',
        'Protection': 'Internal ankle, heel, toe',
        'Weight': '1.8 kg/pair'
      },
      sizes: ['39', '40', '41', '42', '43', '44', '45', '46'],
      colors: [
        { name: 'Black', hex: '#1f2937' },
        { name: 'White', hex: '#ffffff' },
        { name: 'Red', hex: '#dc2626' }
      ],
      inStock: true,
      stockQuantity: 12,
      warranty: '2 Years'
    },
    {
      id: 4,
      name: 'Dainese D-Air Racing Suit',
      brand: 'Dainese',
      price: 150000,
      originalPrice: 150000,
      category: 'Suit',
      type: 'Racing',
      rating: 4.9,
      images: [
        'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=600&auto=format&fit=crop'
      ],
      description: 'The ultimate in rider protection with integrated D-Air airbag system and premium cowhide leather construction.',
      features: [
        'Integrated D-Air airbag system',
        'Premium cowhide leather construction',
        'Composite protectors on shoulders and elbows',
        'Aluminum shoulder sliders',
        'CE certified to EN 17092-1:2020',
        'Perforated leather panels for ventilation'
      ],
      specifications: {
        'Material': 'Cowhide leather with composite protectors',
        'Certification': 'CE EN 17092-1:2020',
        'Airbag': 'D-Air system',
        'Protection': 'Shoulders, elbows, back',
        'Ventilation': 'Perforated panels',
        'Weight': '4.2 kg'
      },
      sizes: ['48', '50', '52', '54', '56', '58'],
      colors: [
        { name: 'Black', hex: '#1f2937' },
        { name: 'Red/Black', hex: '#dc2626' },
        { name: 'White/Black', hex: '#ffffff' }
      ],
      inStock: false,
      stockQuantity: 0,
      warranty: '2 Years'
    },
    {
      id: 5,
      name: 'BMW GS Carbon Gloves',
      brand: 'BMW',
      price: 12000,
      originalPrice: 12600,
      category: 'Gloves',
      type: 'Adventure',
      rating: 4.5,
      images: [
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?q=80&w=600&auto=format&fit=crop'
      ],
      description: 'Adventure touring gloves with carbon knuckle protection and Gore-Tex membrane for all-weather performance.',
      features: [
        'Carbon knuckle protection',
        'Gore-Tex membrane for waterproofing',
        'Touchscreen compatible fingertips',
        'Reinforced palm with leather overlay',
        'Adjustable cuffs with Velcro',
        'Reflective elements for visibility'
      ],
      specifications: {
        'Material': 'Leather with Gore-Tex',
        'Protection': 'Carbon knuckles, reinforced palm',
        'Waterproofing': 'Gore-Tex membrane',
        'Touchscreen': 'Compatible fingertips',
        'Closure': 'Velcro cuffs',
        'Weight': '180g/pair'
      },
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: [
        { name: 'Black', hex: '#1f2937' },
        { name: 'Brown', hex: '#92400e' }
      ],
      inStock: true,
      stockQuantity: 20,
      warranty: '1 Year'
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cart: CartService,
    private wishlist: WishlistService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.gear = this.gears.filter(g => g.id === id)[0];

    if (this.gear) {
      this.selectedSize = this.gear.sizes[0];
      this.selectedColor = this.gear.colors[0].name;
    }
  }

  selectImage(image: string) {
    // For future image gallery functionality
  }

  selectSize(size: string) {
    this.selectedSize = size;
  }

  selectColor(color: any) {
    this.selectedColor = color.name;
  }

  increaseQuantity() {
    if (this.quantity < this.gear.stockQuantity) {
      this.quantity++;
    }
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart() {
    if (!this.gear.inStock) return;

    const cartItem = {
      ...this.gear,
      quantity: this.quantity,
      selectedSize: this.selectedSize,
      selectedColor: this.selectedColor
    };

    this.cart.add(cartItem);
    alert(`${this.gear.name} added to cart!`);
  }

  toggleWishlist() {
    if (this.wishlist.isInWishlist(this.gear)) {
      this.wishlist.remove(this.gear);
    } else {
      this.wishlist.add(this.gear);
    }
  }

  isInWishlist(): boolean {
    return this.wishlist.isInWishlist(this.gear);
  }

  shareGear() {
    if (navigator.share) {
      navigator.share({
        title: `${this.gear.brand} ${this.gear.name}`,
        text: `Check out this ${this.gear.brand} ${this.gear.name} for ₹${this.gear.price.toLocaleString()}`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  }

  getTotalPrice(): number {
    return this.gear.price * this.quantity;
  }

  getDiscountPercentage(): number {
    if (this.gear.originalPrice && this.gear.originalPrice > this.gear.price) {
      return Math.round(((this.gear.originalPrice - this.gear.price) / this.gear.originalPrice) * 100);
    }
    return 0;
  }
}
