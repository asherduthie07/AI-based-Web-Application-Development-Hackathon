import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe, NgFor } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, NgFor, CurrencyPipe, MatCardModule, MatButtonModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent {
  products = [
    { id: 1, name: 'Wireless Mouse', price: 899, image: 'https://via.placeholder.com/150' },
    { id: 2, name: 'Mechanical Keyboard', price: 2999, image: 'https://via.placeholder.com/150' },
    { id: 3, name: 'USB-C Hub', price: 1499, image: 'https://via.placeholder.com/150' },
    { id: 4, name: 'Noise Cancelling Headphones', price: 4999, image: 'https://via.placeholder.com/150' },
  ];
}
