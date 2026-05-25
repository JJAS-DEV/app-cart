import { Component, OnInit } from '@angular/core';
import { Product } from '../models/product';
import { ProductService } from '../services/product.service';
import { CatalogoComponent } from './catalogo/catalogo.component';
import { CartComponent } from './cart/cart.component';
import { CartItem } from '../models/cartItem';
import { NavbarComponent } from './navbar/navbar.component';
import { CartModalComponent } from './cart-modal/cart-modal.component';

@Component({
  selector: 'cart-app',
  imports: [CatalogoComponent, NavbarComponent,CartModalComponent],
  templateUrl: './cart-app.component.html',
})
export class CartAppComponent implements OnInit {

  products: Product[] = [];
  items: CartItem[] = [];
  // total: number = 0;
  
  showCart: boolean = false;

  ngOnInit(): void {
    this.products = this.productService.findAll();
    this.items = JSON.parse(sessionStorage.getItem('cart')!|| '[]');
    // this.calculeTotal();

  }
  constructor(private productService: ProductService) {
    // this.saveSession();

    // this.calculeTotal();


  }
  onAddToCart(product: Product) {

    const hasItem = this.items.find(item => item.product.id === product.id);
    if (hasItem) {
      hasItem.quantity++;
      // this.saveSession();

      // this.calculeTotal();

      return;
    } else {
      this.items = [...this.items, { product, quantity: 1 }];
      // this.saveSession();

      // this.calculeTotal();


    }




  }
  onDeleteCart(id: number) {
    this.items = this.items.filter(item => item.product.id !== id);
    sessionStorage.removeItem('cart');
    // this.calculeTotal();
  }
  // calculeTotal(): void {

  //   this.total = this.items.reduce((acumulator, item) => acumulator + item.product.price * item.quantity, 0);
  //       // this.saveSession();

  // }

  // saveSession(): void {
  //   sessionStorage.setItem('cart', JSON.stringify(this.items));
  // }

  opencart(): void {
    this.showCart = !this.showCart;
  }
}
