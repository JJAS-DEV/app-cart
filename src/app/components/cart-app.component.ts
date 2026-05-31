import { Component, OnInit } from '@angular/core';
import { Product } from '../models/product';
import { ProductService } from '../services/product.service';
import { CatalogoComponent } from './catalogo/catalogo.component';
import { CartComponent } from './cart/cart.component';
import { CartItem } from '../models/cartItem';
import { NavbarComponent } from './navbar/navbar.component';
import { Router, RouterOutlet } from '@angular/router';
import { SharingDataService } from '../services/sharing-data.service';
import Swal from 'sweetalert2'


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
    this
    this.onDeleteCart();
    this.calculeTotal();



  }
  constructor(
    private router: Router,
    private productService: ProductService,
    private sharingdata: SharingDataService) {
    this.items = JSON.parse(sessionStorage.getItem('cart')! || '[]');



    this.calculeTotal();
    this.onAddToCart();


  }
  onAddToCart(): void {
    this.sharingdata.cartEventEmitter.subscribe(product => {
      const hasItem = this.items.find(item => item.product.id === product.id);
      if (hasItem) {
        hasItem.quantity++;
        this.saveSession();

        this.calculeTotal();

        return;
      } else {
        this.items = [...this.items, { product, quantity: 1 }];
        this.saveSession();

        this.calculeTotal();


      }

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
        if(result.isConfirmed){
          
            this.items = this.items.filter(item => item.product.id !== id);
        this.calculeTotal();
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
  calculeTotal(): void {

    this.total = this.items.reduce((acumulator, item) => acumulator + item.product.price * item.quantity, 0);
    this.saveSession();

  }

  saveSession(): void {
    sessionStorage.setItem('cart', JSON.stringify(this.items));

  }

  opencart(): void {
    this.showCart = !this.showCart;
  }
}
