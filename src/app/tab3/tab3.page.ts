import { Component } from '@angular/core';
import {CarritoServ, CarritoInt} from '../services/carrito'

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false,
})
export class Tab3Page {
  items: CarritoInt[] = [];
  constructor(public cart: CarritoServ) {
    this.cart.carrcom$.subscribe(v => this.items = v);
  }
  dec(id: number){ this.cart.dec(id); }
  remove(id: number){ this.cart.remove(id); }
  clear(){ this.cart.clear(); }
}
