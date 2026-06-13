import { Component, EventEmitter, input, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { CartItem } from '../../models/cartItem';
import { SharingDataService } from '../../services/sharing-data.service';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { itemsState } from '../../store/items.reducer';
import { total } from '../../store/items.actions';

@Component({
  selector: 'cart',
  imports: [],
  templateUrl: './cart.component.html',
})
export class CartComponent implements OnInit {
  items: CartItem[] = [];
  total: number = 0;

  constructor(private store: Store<{ items: itemsState }>
    , private sharingDataService: SharingDataService, private router: Router) {

    this.store.select((state) => state.items).subscribe((state) => {
      this.items = state.items;
      this.total = state.total;
    });

  
  
  }
  ngOnInit(): void {
    this.store.dispatch(total());
  }








  onDeleteCart(id: number) {
    this.sharingDataService.idProductEvenetEmitter.emit(id);
  }


}
