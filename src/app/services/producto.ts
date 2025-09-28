import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

export interface ProductoInt {id: number; nombre:string; precio: number};

@Injectable({
  providedIn: 'root'
})
export class ProductoServ {
constructor (private http:HttpClient)  {}
getProductos(): Observable<ProductoInt[]>{
  return this.http.get<ProductoInt[]>('assets/products.json')
}
}
