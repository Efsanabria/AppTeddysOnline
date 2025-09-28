import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class Autenticacion {
  private readonly tokenKey = 'auth_token';
  private readonly userKey ='auth_user';

  isLoggedIn (): boolean {
    return !!localStorage.getItem(this.tokenKey)
  }
  async login (usuario: string, clave:string): Promise<boolean>{
    if (usuario === 'admin' && clave === '56789'){
      localStorage.setItem(this.tokenKey, 'demo-token');
      localStorage.setItem(this.userKey, JSON.stringify({usuario}));
      return true;
    }
    return false
  }
  logout () {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
  }
  getUser(): {usuario:string} | null {
    const e = localStorage.getItem(this.userKey);
    return e ? JSON.parse(e):null;
  }
}
