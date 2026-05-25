import { Component, EventEmitter, input, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CartItem } from '../../models/cartItem';

@Component({
  selector: 'cart',
  imports: [],
  templateUrl: './cart.component.html',
})
export class CartComponent implements OnChanges {
  @Input()
  items: CartItem[] = [];
  total!: number;





  @Output()
  idProductEvenetEmitter = new EventEmitter<number>();


  ngOnChanges(changes: SimpleChanges): void {
    let itemsChanges = changes['items'];
    this.calculeTotal();
      this.saveSession();
    



  }
  onDeleteCart(id: number) {
    this.idProductEvenetEmitter.emit(id);
  }
  calculeTotal(): void {

    this.total = this.items.reduce((acumulator, item) => acumulator + item.product.price * item.quantity, 0);
    // this.saveSession();

  }

  saveSession(): void {
    sessionStorage.setItem('cart', JSON.stringify(this.items));
  }

}
