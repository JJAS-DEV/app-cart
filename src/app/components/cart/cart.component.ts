import { Component, EventEmitter, input, Input, Output } from '@angular/core';
import { CartItem } from '../../models/cartItem';

@Component({
  selector: 'cart',
  imports: [],
  templateUrl: './cart.component.html',
})
export class CartComponent {
  @Input()
  items:CartItem[] =[];
  @Input()
  total!:number;


  

  @Output()
  idProductEvenetEmitter= new EventEmitter<number>();


  onDeleteCart(id:number){
    this.idProductEvenetEmitter.emit(id);
  }

 
}
