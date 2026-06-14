import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Product } from '../../models/product';
import { ProductCardComponent } from '../product-card/product-card.component';
import { Router } from '@angular/router';
import { SharingDataService } from '../../services/sharing-data.service';
import { ProductService } from '../../services/product.service';
import { Store } from '@ngrx/store';
import { load } from '../../store/products.actions';

@Component({
  selector: 'catalogo',
  imports: [ProductCardComponent],
  templateUrl: './catalogo.component.html',
})
export class CatalogoComponent  implements OnInit {
  products!: Product[];

  constructor(
    private store:Store<{products:any}>,
    private sharingdata: SharingDataService, private router: Router , private producservice:ProductService) {
      this.store.select((store) => store.products).subscribe((store) => {        this.products = store.products;
      });
    
  }
  ngOnInit(): void {
    this.store.dispatch(load({products:this.producservice.findAll()}));
  }
 

  onAddCart(product: Product) {
    this.sharingdata.cartEventEmitter.emit(product);



  }
}
