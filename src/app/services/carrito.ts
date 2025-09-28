import { Injectable } from '@angular/core';
import {BehaviorSubject} from 'rxjs';
import {Preferences} from '@capacitor/preferences';
import type {ProductoServ, ProductoInt} from './producto';

export interface CarritoInt {id:number; nombre: string; precio: number; cantidad: number;}

@Injectable({
  providedIn: 'root'
})
export class CarritoServ {
  private readonly key = 'carrcom';
  private items$ = new BehaviorSubject<CarritoInt[]>([]);

  constructor(){
    this.load();
  }

  get carrcom$() { return this.items$.asObservable(); }
  get value() { return this.items$.value; }

  async load() {
    const { value } = await Preferences.get({ key: this.key });
    const parsed: CarritoInt[] = value ? JSON.parse(value) : [];
    this.items$.next(parsed);
  }

  private async persist() {
    await Preferences.set({ key: this.key, value:
    JSON.stringify(this.items$.value) });
  } 

  async add(p: ProductoInt) {
    const items = [...this.items$.value];
    const idx = items.findIndex(i => i.id === p.id);
    if (idx >= 0) items[idx].cantidad += 1; else items.push({ id: p.id, nombre:p.nombre, precio: p.precio, cantidad: 1 });
    this.items$.next(items);
    await this.persist();
  }

  async remove(id: number) {
    const items = this.items$.value.filter(i => i.id !== id);
    this.items$.next(items);
    await this.persist();
  }

  async dec(id: number) {
    const items = [...this.items$.value];
    const idx = items.findIndex(i => i.id === id);
    if (idx >= 0) {
      items[idx].cantidad -= 1;
      if (items[idx].cantidad <= 0) items.splice(idx, 1);
        this.items$.next(items);
        await this.persist();
    }
  }

  async clear() {
    this.items$.next([]);
    await this.persist();
  }

  subtotal(): number {return this.items$.value.reduce((s, i) => s + i.precio * i.cantidad, 0);
  }

  envio(): number {return this.subtotal() >= 100000 ? 0 : (this.subtotal() > 0 ? 3000 : 0);
  }

  total(): number {return this.subtotal() + this.envio();
  }
}
