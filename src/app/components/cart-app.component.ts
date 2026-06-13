import { Component, OnInit } from '@angular/core';
import { Product } from '../models/product';
import { ProductService } from '../services/product.service';
import { CatalogoComponent } from './catalogo/catalogo.component';
import { CartComponent } from './cart/cart.component';
import { CartItem } from '../models/cartItem';
import { NavbarComponent } from './navbar/navbar.component';
import { Router, RouterOutlet } from '@angular/router';
import Swal from 'sweetalert2'
import { SharingDataService } from '../services/sharing-data.service';
import { itemsReducer, itemsState } from '../store/items.reducer';
import { Store } from '@ngrx/store';
import { add, remove, total } from '../store/items.actions';


@Component({
  selector: 'cart-app',
  imports: [NavbarComponent, RouterOutlet],
  templateUrl: './cart-app.component.html',
})

export class CartAppComponent implements OnInit {

  // products: Product[] = [];
  items: CartItem[] = [];
  total: number = 0;


  showCart: boolean = false;

  ngOnInit(): void {

    // this.products = this.productService.findAll();
    // this.store.dispatch(total());

    this.onDeleteCart();
    this.onAddToCart();
    // this.calculeTotal();



  }
  constructor(
    private store: Store<{ items: itemsState }>,
    private router: Router,
    private sharingdata: SharingDataService) {
    // this.items = JSON.parse(sessionStorage.getItem('cart')! || '[]');

    this.store.select((state)=>state.items).subscribe((state) => {
      this.items = state.items;
      this.total = state.total;

      console.log("cambio el estado");
    });



    // this.calculeTotal();
    //this.onAddToCart();


  }
  onAddToCart(): void {

    this.sharingdata.cartEventEmitter.subscribe(product => {

      this.store.dispatch(add({ product }));
      this.store.dispatch(total());
      this.saveSession();

      // this.calculeTotal();

      Swal.fire({
        title: "shopping cart",
        text: "nuevo producto agregado " + product.name,
        icon: "success"
      });

      // this.router.navigate(['/cart'],{
      //   state:{
      //     items:this.items, total:this.total,

      //   }
      // })






    })






  }
  onDeleteCart(): void {
    this.sharingdata.idProductEvenetEmitter.subscribe(id => {

      Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
      }).then((result) => {
        if (result.isConfirmed) {

          // this.calculeTotal();
          this.store.dispatch(remove({ id }));

          this.saveSession();

          this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {

            this.router.navigate(['/cart'], {
              state: {
                items: this.items, total: this.total,
              }
            })

          })
        }
        if (result.isConfirmed) Swal.fire(
          {

            title: "eliminado!",
            text: "Your file has been deleted.",
            icon: "success"

          });

      });


    })

  }
  // calculeTotal(): void {

  //   this.total = this.items.reduce((acumulator, item) => acumulator + item.product.price * item.quantity, 0);
  //   this.saveSession();

  // }

  saveSession(): void {
    sessionStorage.setItem('cart', JSON.stringify(this.items));

  }

  opencart(): void {
    this.showCart = !this.showCart;
  }
}
