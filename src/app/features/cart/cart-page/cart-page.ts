import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CartService, CartItem } from '../../../core/services';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cart-page.html',
  styleUrls: ['./cart-page.css'],
})
export class CartPage implements OnInit, OnDestroy {
  cart: CartItem[] = [];
  taxRate = 0.18;
  private subscription = new Subscription();

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.cart = this.cartService.getCart();
    this.subscription.add(
      this.cartService.cart$.subscribe(cart => {
        this.cart = cart;
      })
    );
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  get subtotal(): number {
    return this.cartService.subtotal();
  }

  get tax(): number {
    return this.cartService.tax(this.taxRate);
  }

  get total(): number {
    return this.cartService.total(this.taxRate);
  }

  updateQuantity(item: CartItem, quantity: number) {
    this.cartService.updateQuantity(item.id, quantity);
  }

  remove(item: CartItem) {
    this.cartService.remove(item.id);
  }

  proceedToCheckout() {
    alert('Proceeding to checkout is not implemented in this demo.');
  }
}
