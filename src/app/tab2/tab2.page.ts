import { Component, OnInit} from '@angular/core';
import {ProductoServ, ProductoInt} from '../services/producto';
import {CarritoServ} from '../services/carrito'

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page implements OnInit {
  productos: ProductoInt [] = [];
  cargando = true;

constructor(private ps: ProductoServ, private cart: CarritoServ) {}
ngOnInit() {
  this.ps.getProductos().subscribe({
    next: p => { this.productos = p; this.cargando = false; },
    error: _ => { this.cargando = false; }
  });
}
add(p: ProductoInt) { this.cart.add(p); }
}
