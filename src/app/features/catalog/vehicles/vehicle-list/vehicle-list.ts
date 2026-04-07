import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Card } from '../../../../shared/components';
import { CompareService } from '../../../../core/services';
import { Vehicle } from '../../../../models/models/vehicle.model';

@Component({
  selector: 'app-vehicle-list',
  standalone: true,
  imports: [CommonModule, FormsModule, Card],
  templateUrl: './vehicle-list.html',
  styleUrls: ['./vehicle-list.css']
})
export class VehicleList {
  selectedType = 'All';
  selectedBrand = 'All';
  selectedEngine = 'All';
  selectedMileage = 'All';
  selectedFuel = 'All';
  selectedTransmission = 'All';
  selectedSeating = 'All';
  minPrice = 0;
  maxPrice = 2500000;
  searchText = '';
  sortOption = '';
  selectedVehicles: any[] = [];

  vehicles: Vehicle[] = [
    {
      id: 1,
      name: 'Yamaha R15',
      brand: 'Yamaha',
      price: 180000,
      type: 'bike',
      category: 'Sport',
      rating: 4.6,
      mileage: '40 kmpl',
      engine: '155cc',
      colors: ['#0d2146', '#e5e7eb', '#ec4899'],
      transmission: 'Manual',
      seating: 2,
      gallery: [
        'https://imgd.aeplcdn.com/664x374/n/cw/ec/103795/r15-right-front-three-quarter.jpeg',
        'https://images.unsplash.com/photo-1517263904808-5dc1ae71b7fa?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e5?q=80&w=1200&auto=format&fit=crop'
      ],
      features: ['LED headlamp', 'Digital instrument cluster', 'Slip-and-assist clutch'],
      description: 'Styled for sporty road use with a sharp fairing and responsive engine, the R15 is built for the young rider looking for value and performance.',
      specs: '155cc • 18.6 bhp • 40 kmpl'
    },
    {
      id: 2,
      name: 'KTM Duke 390',
      brand: 'KTM',
      price: 300000,
      type: 'bike',
      category: 'Naked',
      rating: 4.8,
      mileage: '30 kmpl',
      engine: '373cc',
      colors: ['#f97316', '#111827', '#ffffff'],
      transmission: 'Manual',
      seating: 2,
      gallery: [
        'https://imgd.aeplcdn.com/664x374/n/cw/ec/129699/duke-390-right-front-three-quarter.jpeg',
        'https://images.unsplash.com/photo-1558980664-10a60fc1f4f4?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1518170690345-4b6cf8146c73?q=80&w=1200&auto=format&fit=crop'
      ],
      features: ['TFT display', 'Ride by wire', 'Cornering ABS'],
      description: 'A high-performance naked bike with strong mid-range power and premium technology for aggressive city riding.',
      specs: '373cc • 43.5 bhp • 30 kmpl'
    },
    {
      id: 3,
      name: 'Royal Enfield Classic 350',
      brand: 'Royal Enfield',
      price: 190000,
      type: 'bike',
      category: 'Cruiser',
      rating: 4.4,
      mileage: '35 kmpl',
      engine: '349cc',
      colors: ['#111827', '#b45309', '#f8fafc'],
      transmission: 'Manual',
      seating: 2,
      gallery: [
        'https://images.unsplash.com/photo-1602435428992-30ff40a18fb9?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1558980394-6110bce9c8c0?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1503919545887-7b8dc2e5d725?q=80&w=1200&auto=format&fit=crop'
      ],
      features: ['Classic cruiser styling', 'Comfort saddle', 'Dual-channel ABS'],
      description: 'A timeless cruiser with modern handling, suited for relaxed highways and urban touring.',
      specs: '349cc • 20.2 bhp • 35 kmpl'
    },
    {
      id: 4,
      name: 'Honda CB300R',
      brand: 'Honda',
      price: 255000,
      type: 'bike',
      category: 'Naked',
      rating: 4.5,
      mileage: '34 kmpl',
      engine: '286cc',
      colors: ['#111827', '#d97706', '#f8fafc'],
      transmission: 'Manual',
      seating: 2,
      gallery: [
        'https://images.unsplash.com/photo-1604216485707-3a722c5647c2?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1462691221832-2a8c3d8af2b1?q=80&w=1200&auto=format&fit=crop'
      ],
      features: ['Lightweight chassis', 'LED lighting', 'Traction control'],
      description: 'A premium street bike with crisp handling, perfect for commuters who prefer a modern naked profile.',
      specs: '286cc • 30.4 bhp • 34 kmpl'
    },
    {
      id: 5,
      name: 'Hyundai Creta',
      brand: 'Hyundai',
      price: 1200000,
      type: 'car',
      category: 'SUV',
      rating: 4.7,
      mileage: '18 kmpl',
      engine: '1497cc',
      colors: ['#0f172a', '#ffffff', '#2563eb'],
      transmission: 'Automatic',
      seating: 5,
      gallery: [
        'https://imgd.aeplcdn.com/664x374/n/cw/ec/115777/creta-right-front-three-quarter.jpeg',
        'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1200&auto=format&fit=crop'
      ],
      features: ['Sunroof', '10.25" touchscreen', 'Smart cruise control'],
      description: 'A compact SUV with premium features and solid family comfort, ideal for city and weekend drives.',
      specs: '1497cc • 115 PS • 18 kmpl'
    },
    {
      id: 6,
      name: 'Tata Nexon',
      brand: 'Tata',
      price: 1000000,
      type: 'car',
      category: 'SUV',
      rating: 4.5,
      mileage: '17 kmpl',
      engine: '1497cc',
      colors: ['#0f172a', '#d97706', '#ffffff'],
      transmission: 'Manual',
      seating: 5,
      gallery: [
        'https://imgd.aeplcdn.com/664x374/n/cw/ec/140591/nexon-right-front-three-quarter.jpeg',
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600411262610-1a5211f94cf2?q=80&w=1200&auto=format&fit=crop'
      ],
      features: ['360° camera', 'Connected car tech', 'Dual airbags'],
      description: 'A value-packed SUV with smart features and a modern cabin built for everyday use.',
      specs: '1497cc • 110 PS • 17 kmpl'
    },
    {
      id: 7,
      name: 'Mahindra Thar',
      brand: 'Mahindra',
      price: 1600000,
      type: 'car',
      category: 'Offroad',
      rating: 4.3,
      mileage: '14 kmpl',
      engine: '1997cc',
      colors: ['#111827', '#f97316', '#f8fafc'],
      transmission: 'Manual',
      seating: 4,
      gallery: [
        'https://images.unsplash.com/photo-1549924231-f129b911e442?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1529101091764-c3526daf38fe?q=80&w=1200&auto=format&fit=crop'
      ],
      features: ['4x4 drive', 'Rugged chassis', 'Soft-top options'],
      description: 'Built for adventure, the Thar is a tough off-road SUV with a strong personality and durable hardware.',
      specs: '1997cc • 149 PS • 14 kmpl'
    },
    {
      id: 8,
      name: 'MG Hector',
      brand: 'MG',
      price: 1300000,
      type: 'car',
      category: 'SUV',
      rating: 4.4,
      mileage: '16 kmpl',
      engine: '1498cc',
      colors: ['#0f172a', '#38bdf8', '#f8fafc'],
      transmission: 'Automatic',
      seating: 5,
      gallery: [
        'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop'
      ],
      features: ['Panoramic sunroof', 'Connected car app', '6 airbags'],
      description: 'A premium family SUV with spacious interior, connected technology and modern styling.',
      specs: '1498cc • 143 PS • 16 kmpl'
    }
  ];

  filteredVehicles = [...this.vehicles];

  constructor(private compareService: CompareService) {
    this.selectedVehicles = this.compareService.getSelectedVehicles();
    this.applyFilters();
  }

  get brandOptions() {
    if (this.selectedType === 'bike') {
      return ['All', 'Yamaha', 'KTM', 'Honda', 'Royal Enfield'];
    }
    if (this.selectedType === 'car') {
      return ['All', 'Hyundai', 'Tata', 'Mahindra', 'MG'];
    }
    return ['All', 'Yamaha', 'KTM', 'Honda', 'Royal Enfield', 'Hyundai', 'Tata', 'Mahindra', 'MG'];
  }

  get engineOptions() {
    return ['All', '150cc', '250cc', '300cc', '350cc', '400cc'];
  }

  get mileageOptions() {
    return ['All', '20+ kmpl', '25+ kmpl', '30+ kmpl'];
  }

  get fuelOptions() {
    return ['All', 'Petrol', 'Diesel', 'Electric'];
  }

  get transmissionOptions() {
    return ['All', 'Manual', 'Automatic'];
  }

  get seatingOptions() {
    return ['All', '4', '5', '7'];
  }

  applyFilters() {
    this.filteredVehicles = this.vehicles.filter(vehicle => {
      const matchesType = this.selectedType === 'All' || vehicle.type === this.selectedType.toLowerCase();
      if (!matchesType) {
        return false;
      }

      const matchesBrand = this.selectedBrand === 'All' || vehicle.brand === this.selectedBrand;
      const matchesPrice = vehicle.price >= this.minPrice && vehicle.price <= this.maxPrice;
      const matchesSearch = !this.searchText ||
        vehicle.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        vehicle.brand.toLowerCase().includes(this.searchText.toLowerCase()) ||
        vehicle.category.toLowerCase().includes(this.searchText.toLowerCase());

      if (!matchesBrand || !matchesPrice || !matchesSearch) {
        return false;
      }

      if (this.selectedType === 'bike') {
        if (this.selectedEngine !== 'All' && !vehicle.engine.includes(this.selectedEngine)) {
          return false;
        }
        if (this.selectedMileage !== 'All') {
          const target = Number(this.selectedMileage.replace('+ kmpl', ''));
          const actual = Number(vehicle.mileage.replace(' kmpl', ''));
          if (actual < target) {
            return false;
          }
        }
      }

      if (this.selectedType === 'car') {
        if (this.selectedFuel !== 'All' && vehicle.fuel !== this.selectedFuel) {
          return false;
        }
        if (this.selectedTransmission !== 'All' && vehicle.transmission !== this.selectedTransmission) {
          return false;
        }
        if (this.selectedSeating !== 'All' && String(vehicle.seating) !== this.selectedSeating) {
          return false;
        }
      }

      return true;
    });

    this.applySorting();
  }

  applySorting() {
    if (this.sortOption === 'low-high') {
      this.filteredVehicles.sort((a, b) => a.price - b.price);
    } else if (this.sortOption === 'high-low') {
      this.filteredVehicles.sort((a, b) => b.price - a.price);
    }
  }

  toggleCompare(vehicle: any) {
    this.compareService.toggleCompare(vehicle);
    this.selectedVehicles = this.compareService.getSelectedVehicles();
  }

  isSelected(vehicle: any) {
    return this.selectedVehicles.some(v => v.id === vehicle.id);
  }
}