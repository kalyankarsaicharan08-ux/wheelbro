import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WishlistService } from '../../../core/services/wishlist';
import { CartService } from '../../../core/services/cart';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card.html',
  styleUrls: ['./card.css']
})
export class Card {
  @Input() item: any;
  @Input() showCart = true;
  @Input() showCompare = false;
  @Input() showWishlist = true;
  @Input() quantity = 1;
  @Input() showAddToCart = true;
  @Input() showQuantityControls = true;

  wishlist = inject(WishlistService);
  cartService = inject(CartService);

  toggleWishlist() {
    if (this.wishlist.isInWishlist(this.item)) {
      this.wishlist.remove(this.item);
    } else {
      this.wishlist.add(this.item);
    }
  }

  addToCart() {
    if (!this.showCart || !this.item) return;

    const cartItem = {
      id: this.item.id,
      name: this.item.name,
      brand: this.item.brand,
      price: this.item.price,
      image: this.item.image || this.item.images?.[0],
      quantity: this.quantity,
      type: this.item.type,
      category: this.item.category,
      specs: this.item.specs || this.item.engine || this.item.fuel || ''
    };

    this.cartService.addToCart(cartItem);
  }

  increaseQuantity() {
    this.quantity++;
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  isInWishlist(): boolean {
    return this.wishlist.isInWishlist(this.item);
  }

  getItemImage(): string {
    return this.item.image || this.item.images?.[0] || 'https://via.placeholder.com/300x200?text=No+Image';
  }

  getItemSpecs(): string {
    if (this.item.specs) {
      if (typeof this.item.specs === 'object') {
        return this.item.specs.engine || this.item.specs.fuel || 'Details available';
      }
      return this.item.specs;
    }
    return this.item.engine || this.item.fuel || 'Details available';
  }
}