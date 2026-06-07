import { EventEmitter, Injectable } from '@angular/core';
import { Product } from '../models/product';


@Injectable({
  providedIn: 'root'
})
export class SharingDataService {
    private  _idProductEvenetEmitter = new EventEmitter<number>();
  private _cartEventEmitter: EventEmitter<Product> = new EventEmitter<Product>();


  constructor() { }

  get idProductEvenetEmitter():EventEmitter<number>{
    return this._idProductEvenetEmitter;
  }

  get cartEventEmitter():EventEmitter<Product>{
    return this._cartEventEmitter;
  }
}
