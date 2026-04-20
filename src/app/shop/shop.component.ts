import { Component, inject, PLATFORM_ID, OnInit } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.scss']
})
export class ShopComponent implements OnInit {
  private platformId = inject(PLATFORM_ID);
  private router = inject(Router);

  // Variables de estado del carrito
  cartCount = 0;
  rpTotal = 0;
  precioTotal = 0;

  // Lista oficial de paquetes (según la imagen de Riot)
  paquetes = [
    { rp: 575, precio: 4.25, popular: false },
    { rp: 1380, precio: 9.25, popular: false },
    { rp: 2800, precio: 18.50, popular: true }, // El paquete "Popular"
    { rp: 6500, precio: 41.99, popular: false },
    { rp: 13500, precio: 84.99, popular: false }
  ];

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      if (!localStorage.getItem('token')) {
        this.router.navigate(['/login']);
      }
    }
  }

  // Ahora recibe los valores del paquete seleccionado
  agregarPaquete(rp: number, precio: number): void {
    this.cartCount++;
    this.rpTotal += rp;
    this.precioTotal += precio;
  }

  limpiarCarrito(): void {
    this.cartCount = 0;
    this.rpTotal = 0;
    this.precioTotal = 0;
  }

  completarCompra(): void {
    if (this.cartCount > 0) {
      alert(`¡ÉXITO! Has adquirido ${this.rpTotal} RP por un total de $${this.precioTotal.toFixed(2)} USD.`);
      this.limpiarCarrito();
      this.router.navigate(['/']); 
    }
  }

  volverAlInicio(): void {
    this.router.navigate(['/']);
  }
}