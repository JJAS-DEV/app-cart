import { Component, EventEmitter, input, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CartItem } from '../../models/cartItem';
import { SharingDataService } from '../../services/sharing-data.service';
import { Router } from '@angular/router';

@Component({
  selector: 'cart',
  imports: [],
  templateUrl: './cart.component.html',
})
export class CartComponent   {
  items: CartItem[] = [];
  total: number= 0;

  constructor(private sharingDataService:SharingDataService,private router: Router){
      this.items = this.router.getCurrentNavigation()?.extras.state!['items'];
      this.total = this.router.getCurrentNavigation()?.extras.state!['total'];

  }







  
  onDeleteCart(id: number) {
    this.sharingDataService.idProductEvenetEmitter.emit(id);
  }
  

}
