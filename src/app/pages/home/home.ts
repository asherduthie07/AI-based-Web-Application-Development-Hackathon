import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MatCardModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  hero = {
    banner: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1600',
    title: 'Welcome to MyShop',
    subtitle: 'Find everything you need at the best prices!',
    buttonText: 'Shop Now',
    buttonLink: '/products'
  };

  categories = [
    {
      name: 'Electronics',
      description: 'Latest gadgets and devices',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600'
    },
    {
      name: 'Fashion',
      description: 'Trendy clothes and accessories',
      image: 'https://images.unsplash.com/photo-1521334884684-d80222895322?w=600'
    },
    {
      name: 'Home & Kitchen',
      description: 'Essentials for every home',
      image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=600'
    }
  ];

  featured = [
    {
      title: 'Smartphone Sale',
      image: 'https://images.unsplash.com/photo-1512499617640-c2f999098c0b?w=800',
      link: '/products'
    },
    {
      title: '50% Off Fashion',
      image: 'https://images.unsplash.com/photo-1521335629791-ce4aec67dd47?w=800',
      link: '/products'
    }
  ];
}
