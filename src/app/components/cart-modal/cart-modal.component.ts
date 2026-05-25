import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CartComponent } from '../cart/cart.component';
import { CartItem } from '../../models/cartItem';

@Component({
  selector: 'cart-modal',
  imports: [CartComponent],
  templateUrl: './cart-modal.component.html',
})
export class CartModalComponent {
  @Input()
  items:CartItem[] =[];
  @Input()
  // total!:number;
 @Output()
  idProductEvenetEmitter= new EventEmitter<number>();

    @Output() open = new EventEmitter();

  opencart(): void{
    this.open.emit();
  }


  onDeleteCart(id:number){
    this.idProductEvenetEmitter.emit(id);
  }
}
