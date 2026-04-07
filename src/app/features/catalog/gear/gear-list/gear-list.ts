import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Card } from '../../../../shared/components/card/card';

@Component({
  selector: 'app-gear-list',
  standalone: true,
  imports: [CommonModule, FormsModule, Card],
  templateUrl: './gear-list.html',
  styleUrls: ['./gear-list.css']
})
export class GearList implements OnInit {
  gears = [
    {
      id: 1,
      name: 'AGV K6 Helmet',
      brand: 'AGV',
      price: 25000,
      category: 'Helmet',
      type: 'Full Face',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=400&auto=format&fit=crop',
      features: ['Carbon fiber shell', 'Emergency release system', 'Ventilation system'],
      inStock: true,
      discount: 10
    },
    {
      id: 2,
      name: 'Shoei GT-Air II Helmet',
      brand: 'Shoei',
      price: 35000,
      category: 'Helmet',
      type: 'Full Face',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400&auto=format&fit=crop',
      features: ['Multi-density EPS liner', 'Noise reduction', 'Fog-resistant shield'],
      inStock: true,
      discount: 0
    },
    {
      id: 3,
      name: 'Alpinestars GP Plus R Boots',
      brand: 'Alpinestars',
      price: 28000,
      category: 'Boots',
      type: 'Racing',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=400&auto=format&fit=crop',
      features: ['Microfiber upper', 'Reinforced heel', 'Anti-slip sole'],
      inStock: true,
      discount: 15
    },
    {
      id: 4,
      name: 'Dainese D-Air Racing Suit',
      brand: 'Dainese',
      price: 150000,
      category: 'Suit',
      type: 'Racing',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?q=80&w=400&auto=format&fit=crop',
      features: ['D-Air airbag system', 'Cowhide leather', 'CE certified'],
      inStock: false,
      discount: 0
    },
    {
      id: 5,
      name: 'BMW GS Carbon Gloves',
      brand: 'BMW',
      price: 12000,
      category: 'Gloves',
      type: 'Adventure',
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=400&auto=format&fit=crop',
      features: ['Carbon knuckle protection', 'Gore-Tex membrane', 'Touchscreen compatible'],
      inStock: true,
      discount: 5
    },
    {
      id: 6,
      name: 'Shark Spartan Helmet',
      brand: 'Shark',
      price: 18000,
      category: 'Helmet',
      type: 'Modular',
      rating: 4.4,
      image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=400&auto=format&fit=crop',
      features: ['Modular design', 'Pinlock included', 'Bluetooth ready'],
      inStock: true,
      discount: 0
    },
    {
      id: 7,
      name: 'Krios Pro Jacket',
      brand: 'Krios',
      price: 22000,
      category: 'Jacket',
      type: 'Racing',
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?q=80&w=400&auto=format&fit=crop',
      features: ['Perforated leather', 'CE armor', 'Ventilation zippers'],
      inStock: true,
      discount: 20
    },
    {
      id: 8,
      name: 'RST Tractech Evo 3 Boots',
      brand: 'RST',
      price: 15000,
      category: 'Boots',
      type: 'Adventure',
      rating: 4.3,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=400&auto=format&fit=crop',
      features: ['Waterproof membrane', 'Gear shift pad', 'Ankle protection'],
      inStock: true,
      discount: 0
    }
  ];

  filteredGears = [...this.gears];
  searchTerm = '';
  selectedCategory = 'all';
  selectedType = 'all';
  sortBy = 'name';
  showFilters = false;

  categories = ['all', 'Helmet', 'Jacket', 'Boots', 'Gloves', 'Suit'];
  types = ['all', 'Full Face', 'Modular', 'Open Face', 'Racing', 'Adventure', 'Sport'];

  ngOnInit() {
    this.applyFilters();
  }

  applyFilters() {
    this.filteredGears = this.gears.filter(gear => {
      const matchesSearch = gear.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           gear.brand.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesCategory = this.selectedCategory === 'all' || gear.category === this.selectedCategory;
      const matchesType = this.selectedType === 'all' || gear.type === this.selectedType;

      return matchesSearch && matchesCategory && matchesType;
    });

    this.sortGears();
  }

  sortGears() {
    this.filteredGears.sort((a, b) => {
      switch (this.sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });
  }

  onSearchChange() {
    this.applyFilters();
  }

  onCategoryChange() {
    this.applyFilters();
  }

  onTypeChange() {
    this.applyFilters();
  }

  onSortChange() {
    this.sortGears();
  }

  toggleFilters() {
    this.showFilters = !this.showFilters;
  }

  clearFilters() {
    this.searchTerm = '';
    this.selectedCategory = 'all';
    this.selectedType = 'all';
    this.sortBy = 'name';
    this.applyFilters();
  }

  getGearImage(gear: any): string {
    return gear.image || 'https://via.placeholder.com/300x200?text=No+Image';
  }
}