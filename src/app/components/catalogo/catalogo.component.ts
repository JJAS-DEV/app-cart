import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Product } from '../../models/product';
import { ProductCardComponent } from '../product-card/product-card.component';
import { Router } from '@angular/router';
import { SharingDataService } from '../../services/sharing-data.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'catalogo',
  imports: [ProductCardComponent],
  templateUrl: './catalogo.component.html',
})
export class CatalogoComponent  {
  products!: Product[];

  constructor(private sharingdata: SharingDataService, private router: Router , private producservice:ProductService) {
    this.products= this.producservice.findAll();
  }
 

  onAddCart(product: Product) {

    this.sharingdata.cartEventEmitter.emit(product);


  }
}
