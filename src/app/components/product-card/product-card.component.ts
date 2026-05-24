import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../models/product';

@Component({
  selector: 'product-card',
  imports: [],
  templateUrl: './product-card.component.html',
})
export class ProductCardComponent {

  @Input() 
  product !: Product;
  @Output()
  productEventEmitter: EventEmitter<Product> = new EventEmitter<Product>();

  onAddToCart(product: Product) {
    console.log(`Adding ${product.name} to cart`);

    
    this.productEventEmitter.emit(product);

  }
}
