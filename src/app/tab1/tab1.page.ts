import { Component } from '@angular/core';
import { Autenticacion } from '../services/autenticacion';
import {Router} from '@angular/router'

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {
  
  usuario = ''; clave = '';
msg = '';
  constructor(public auth: Autenticacion, private router: Router) {}

  async login() {
    const ok = await this.auth.login(this.usuario, this.clave);
    if (ok) {
      console.log('Login correcto, navegando a Tab2...');
      this.msg = 'Login correcto ✅';
      this.router.navigate(['/tabs/tab2']);
    } else {
      this.msg = 'Credenciales inválidas ❌';
    }
  }

  logout() {
    this.auth.logout();
    this.msg = 'Sesión cerrada';
  }

}
