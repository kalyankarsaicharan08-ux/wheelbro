import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CompareService, AiService } from '../../../core/services';

type Vehicle = {
  id: number;
  name: string;
  brand: string;
  price: number;
  image?: string;
  images?: string[];
  category?: string;
  engine?: string;
  mileage?: string;
  fuel?: string;
  transmission?: string;
  year?: number;
  seating?: number;
  rating?: number;
  specs?: any;
  type?: string;
  [key: string]: any;
};

@Component({
  selector: 'app-compare-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './compare-page.html',
  styleUrls: ['./compare-page.css']
})
export class ComparePage implements OnInit {
  vehicles: Vehicle[] = [];
  aiRecommendation = '';
  isLoadingAI = false;
  showRecommendation = false;

  specs = [
    { key: 'brand', label: 'Brand' },
    { key: 'price', label: 'Price (₹)', format: 'currency' },
    { key: 'category', label: 'Category' },
    { key: 'type', label: 'Type' },
    { key: 'engine', label: 'Engine' },
    { key: 'power', label: 'Power', nested: 'specs.power' },
    { key: 'torque', label: 'Torque', nested: 'specs.torque' },
    { key: 'mileage', label: 'Mileage', nested: 'specs.mileage' },
    { key: 'topSpeed', label: 'Top Speed', nested: 'specs.topSpeed' },
    { key: 'fuelType', label: 'Fuel Type', nested: 'specs.fuelType' },
    { key: 'transmission', label: 'Transmission' },
    { key: 'length', label: 'Length', nested: 'specs.length' },
    { key: 'weight', label: 'Weight', nested: 'specs.weight' },
    { key: 'fuelTank', label: 'Fuel Tank', nested: 'specs.fuelTank' },
    { key: 'abs', label: 'ABS', nested: 'specs.abs', format: 'boolean' },
    { key: 'warranty', label: 'Warranty', nested: 'specs.warranty' },
    { key: 'rating', label: 'Rating' }
  ];

  constructor(
    private compareService: CompareService,
    private aiService: AiService
  ) {}

  ngOnInit() {
    this.loadComparedVehicles();
  }

  loadComparedVehicles() {
    this.vehicles = this.compareService.getSelectedVehicles();
    if (this.vehicles.length >= 2) {
      this.generateAIRecommendation();
    }
  }

  getMinPrice(): number {
    return Math.min(...this.vehicles.map(v => v.price));
  }

  getMaxPrice(): number {
    return Math.max(...this.vehicles.map(v => v.price));
  }

  async generateAIRecommendation() {
    if (this.vehicles.length < 2) return;

    this.isLoadingAI = true;
    try {
      const vehicleNames = this.vehicles.map(v => `${v.brand} ${v.name}`).join(' vs ');
      const prompt = `Compare these vehicles: ${vehicleNames}. Provide a detailed comparison focusing on performance, features, value for money, and recommend which one is better for different use cases (city riding, highway, touring, etc.). Keep it concise but informative.`;

      this.aiRecommendation = await this.aiService.getRecommendation(prompt);
      this.showRecommendation = true;
    } catch (error) {
      console.error('AI recommendation failed:', error);
      this.aiRecommendation = 'Unable to generate AI recommendation at this time. Please try again later.';
      this.showRecommendation = true;
    } finally {
      this.isLoadingAI = false;
    }
  }

  getSpecValue(vehicle: Vehicle, spec: any): string {
    let value: any;

    if (spec.nested) {
      const keys = spec.nested.split('.');
      value = vehicle;
      for (const key of keys) {
        value = value?.[key];
      }
    } else {
      value = vehicle[spec.key];
    }

    if (value === undefined || value === null) return '-';

    switch (spec.format) {
      case 'currency':
        return `₹${value.toLocaleString()}`;
      case 'boolean':
        return value ? 'Yes' : 'No';
      default:
        return String(value);
    }
  }

  isDifferent(spec: any): boolean {
    if (this.vehicles.length < 2) return false;

    const values = this.vehicles.map(v => this.getSpecValue(v, spec));
    return values.some(value => value !== values[0]);
  }

  removeFromCompare(vehicle: Vehicle) {
    this.compareService.remove(vehicle);
    this.loadComparedVehicles();
  }

  clearAll() {
    this.compareService.clear();
    this.loadComparedVehicles();
    this.showRecommendation = false;
  }

  getBestValue(): Vehicle | null {
    if (this.vehicles.length === 0) return null;

    // Simple algorithm: best rating per price
    return this.vehicles.reduce((best, current) => {
      const bestValue = (best.rating || 0) / best.price;
      const currentValue = (current.rating || 0) / current.price;
      return currentValue > bestValue ? current : best;
    });
  }

  getCheapest(): Vehicle | null {
    if (this.vehicles.length === 0) return null;
    return this.vehicles.reduce((min, current) => current.price < min.price ? current : min);
  }

  getHighestRated(): Vehicle | null {
    if (this.vehicles.length === 0) return null;
    return this.vehicles.reduce((max, current) => (current.rating || 0) > (max.rating || 0) ? current : max);
  }
}
