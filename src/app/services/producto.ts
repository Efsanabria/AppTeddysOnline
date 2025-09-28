import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

export interface Producto {id: number; nombre:string; precio: number};

@Injectable({
  providedIn: 'root'
})
export class Producto {
constructor (private http:HttpClient)  {}
getProductos(): Observable<Producto[]>{
  return this.http.get<Producto[]>('assets/products.json')
}
}
