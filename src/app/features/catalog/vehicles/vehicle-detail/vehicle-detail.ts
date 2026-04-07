import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { WishlistService } from '../../../../core/services/wishlist';
import { CompareService } from '../../../../core/services/compare';
import { Card } from '../../../../shared/components/card/card';

@Component({
  selector: 'app-vehicle-detail',
  standalone: true,
  imports: [CommonModule, Card],
  templateUrl: './vehicle-detail.html',
  styleUrls: ['./vehicle-detail.css']
})
export class VehicleDetail implements OnInit {
  vehicle: any;
  selectedImage = '';
  selectedColor: any;
  isInCompare = false;

  vehicles = [
    {
      id: 1,
      name: 'R15',
      brand: 'Yamaha',
      price: 180000,
      type: 'bike',
      category: 'Sport',
      rating: 4.6,
      image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/103795/r15-right-front-three-quarter.jpeg',
      images: [
        'https://imgd.aeplcdn.com/664x374/n/cw/ec/103795/r15-right-front-three-quarter.jpeg',
        'https://images.unsplash.com/photo-1517263904808-5dc1ae71b7e5?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e5?q=80&w=1200&auto=format&fit=crop'
      ],
      specs: {
        engine: '155cc Single Cylinder',
        displacement: '155cc',
        power: '18.6 bhp @ 10000 rpm',
        torque: '14.7 Nm @ 8500 rpm',
        mileage: '40 kmpl',
        topSpeed: '142 km/h',
        fuelType: 'Petrol',
        length: '1990 mm',
        width: '725 mm',
        height: '1135 mm',
        wheelbase: '1325 mm',
        weight: '142 kg',
        fuelTank: '11 L',
        abs: true,
        brakingSystem: 'Disc (Front & Rear)',
        tyreType: 'Tubeless',
        warranty: '2 Years'
      },
      features: [
        'LED headlamp with LED position lamp',
        'Digital instrument cluster with gear position indicator',
        'Slip-and-assist clutch',
        'Variable valve actuation (VVA)',
        'Assist & slipper clutch',
        'Side stand engine cut-off switch'
      ],
      colors: [
        { name: 'Racing Blue', hex: '#0d2146' },
        { name: 'Thunder Grey', hex: '#6b7280' },
        { name: 'Dark Knight', hex: '#1f2937' }
      ],
      wishlist: false
    },
    {
      id: 2,
      name: 'Duke 390',
      brand: 'KTM',
      price: 300000,
      type: 'bike',
      category: 'Naked',
      rating: 4.8,
      image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/129699/duke-390-right-front-three-quarter.jpeg',
      images: [
        'https://imgd.aeplcdn.com/664x374/n/cw/ec/129699/duke-390-right-front-three-quarter.jpeg',
        'https://images.unsplash.com/photo-1558980664-10a60fc1f4f4?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1518170690345-4b6cf8146c73?q=80&w=1200&auto=format&fit=crop'
      ],
      specs: {
        engine: '373cc Single Cylinder',
        displacement: '373cc',
        power: '43.5 bhp @ 9000 rpm',
        torque: '37 Nm @ 7000 rpm',
        mileage: '30 kmpl',
        topSpeed: '167 km/h',
        fuelType: 'Petrol',
        length: '2072 mm',
        width: '831 mm',
        height: '1109 mm',
        wheelbase: '1357 mm',
        weight: '167 kg',
        fuelTank: '13.4 L',
        abs: true,
        brakingSystem: 'Disc (Front & Rear)',
        tyreType: 'Tubeless',
        warranty: '2 Years'
      },
      features: [
        '5-inch TFT colour display',
        'Ride by wire',
        'Cornering ABS with supermoto mode',
        'KTM MY RIDE app connectivity',
        'Quickshifter+',
        'LED lighting'
      ],
      colors: [
        { name: 'Orange', hex: '#f97316' },
        { name: 'Black', hex: '#111827' },
        { name: 'White', hex: '#ffffff' }
      ],
      wishlist: false
    },
    {
      id: 3,
      name: 'Pulsar NS200',
      brand: 'Bajaj',
      price: 150000,
      type: 'bike',
      category: 'Sport',
      rating: 4.4,
      image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/102843/pulsar-ns200-right-front-three-quarter.jpeg',
      images: [
        'https://imgd.aeplcdn.com/664x374/n/cw/ec/102843/pulsar-ns200-right-front-three-quarter.jpeg',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?q=80&w=1200&auto=format&fit=crop'
      ],
      specs: {
        engine: '199.5cc Single Cylinder',
        displacement: '199.5cc',
        power: '24.5 bhp @ 9750 rpm',
        torque: '18.74 Nm @ 8000 rpm',
        mileage: '36 kmpl',
        topSpeed: '136 km/h',
        fuelType: 'Petrol',
        length: '2017 mm',
        width: '804 mm',
        height: '1060 mm',
        wheelbase: '1363 mm',
        weight: '152 kg',
        fuelTank: '12 L',
        abs: false,
        brakingSystem: 'Disc (Front) & Drum (Rear)',
        tyreType: 'Tubeless',
        warranty: '2 Years'
      },
      features: [
        'Clip-on handlebars',
        'Digital instrument console',
        'Twin exhaust',
        'Split seat',
        'Rear disc brake',
        'Projector headlamp'
      ],
      colors: [
        { name: 'Wild Red', hex: '#dc2626' },
        { name: 'Ebony Black', hex: '#1f2937' },
        { name: 'Wild Green', hex: '#16a34a' }
      ],
      wishlist: false
    },
    {
      id: 4,
      name: 'Classic 350',
      brand: 'Royal Enfield',
      price: 220000,
      type: 'bike',
      category: 'Cruiser',
      rating: 4.7,
      image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/4944/royal-enfield-classic-350-right-front-three-quarter-2.jpeg',
      images: [
        'https://imgd.aeplcdn.com/664x374/n/cw/ec/4944/royal-enfield-classic-350-right-front-three-quarter-2.jpeg',
        'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop'
      ],
      specs: {
        engine: '346cc Single Cylinder',
        displacement: '346cc',
        power: '20.21 bhp @ 5250 rpm',
        torque: '28 Nm @ 4000 rpm',
        mileage: '37 kmpl',
        topSpeed: '114 km/h',
        fuelType: 'Petrol',
        length: '2160 mm',
        width: '790 mm',
        height: '1090 mm',
        wheelbase: '1370 mm',
        weight: '192 kg',
        fuelTank: '13.5 L',
        abs: false,
        brakingSystem: 'Disc (Front) & Drum (Rear)',
        tyreType: 'Tubeless',
        warranty: '2 Years'
      },
      features: [
        'Chrome finish',
        'Spoke wheels',
        'Twin exhaust',
        'Analog instrument cluster',
        'Pillion grab rail',
        'Toolbox'
      ],
      colors: [
        { name: 'Black', hex: '#1f2937' },
        { name: 'Red', hex: '#dc2626' },
        { name: 'Silver', hex: '#9ca3af' }
      ],
      wishlist: false
    },
    {
      id: 5,
      name: 'Creta',
      brand: 'Hyundai',
      price: 1200000,
      type: 'car',
      category: 'SUV',
      rating: 4.7,
      image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/115777/creta-right-front-three-quarter.jpeg',
      images: [
        'https://imgd.aeplcdn.com/664x374/n/cw/ec/115777/creta-right-front-three-quarter.jpeg',
        'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1200&auto=format&fit=crop'
      ],
      specs: {
        engine: '1497cc Petrol',
        displacement: '1497cc',
        power: '113.42 bhp @ 6300 rpm',
        torque: '144.15 Nm @ 4500 rpm',
        mileage: '18 kmpl',
        topSpeed: '180 km/h',
        fuelType: 'Petrol',
        length: '4300 mm',
        width: '1790 mm',
        height: '1635 mm',
        wheelbase: '2610 mm',
        weight: '1200 kg',
        fuelTank: '50 L',
        abs: true,
        brakingSystem: 'Disc (Front & Rear)',
        tyreType: 'Tubeless',
        warranty: '3 Years'
      },
      features: [
        'Panoramic sunroof',
        '10.25-inch touchscreen infotainment',
        'Smart cruise control with stop & go',
        'Wireless phone charger',
        'Ventilated front seats',
        '360-degree camera'
      ],
      colors: [
        { name: 'Phantom Black', hex: '#0f172a' },
        { name: 'White Cream', hex: '#fef3c7' },
        { name: 'Starry Night', hex: '#1e1b4b' }
      ],
      wishlist: false
    },
    {
      id: 6,
      name: 'Nexon',
      brand: 'Tata',
      price: 1000000,
      type: 'car',
      category: 'SUV',
      rating: 4.5,
      image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/140591/nexon-right-front-three-quarter.jpeg',
      images: [
        'https://imgd.aeplcdn.com/664x374/n/cw/ec/140591/nexon-right-front-three-quarter.jpeg',
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600411262610-1a5211f94cf2?q=80&w=1200&auto=format&fit=crop'
      ],
      specs: {
        engine: '1199cc Diesel',
        displacement: '1199cc',
        power: '108.5 bhp @ 4000 rpm',
        torque: '260 Nm @ 1500-2750 rpm',
        mileage: '17 kmpl',
        topSpeed: '160 km/h',
        fuelType: 'Diesel',
        length: '3993 mm',
        width: '1811 mm',
        height: '1606 mm',
        wheelbase: '2498 mm',
        weight: '1300 kg',
        fuelTank: '44 L',
        abs: true,
        brakingSystem: 'Disc (Front & Rear)',
        tyreType: 'Tubeless',
        warranty: '3 Years'
      },
      features: [
        '360-degree camera',
        'Connected car technology',
        'Dual front airbags',
        'Multi-drive modes',
        'Touchscreen infotainment',
        'Cruise control'
      ],
      colors: [
        { name: 'Calgary White', hex: '#ffffff' },
        { name: 'Daytona Grey', hex: '#6b7280' },
        { name: 'Foliage Green', hex: '#16a34a' }
      ],
      wishlist: false
    },
    {
      id: 7,
      name: 'Swift',
      brand: 'Maruti Suzuki',
      price: 650000,
      type: 'car',
      category: 'Hatchback',
      rating: 4.3,
      image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/128413/swift-right-front-three-quarter.jpeg',
      images: [
        'https://imgd.aeplcdn.com/664x374/n/cw/ec/128413/swift-right-front-three-quarter.jpeg',
        'https://images.unsplash.com/photo-1549399735-cef2e2c3f638?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?q=80&w=1200&auto=format&fit=crop'
      ],
      specs: {
        engine: '1197cc Petrol',
        displacement: '1197cc',
        power: '81.80 bhp @ 6000 rpm',
        torque: '113 Nm @ 4200 rpm',
        mileage: '22 kmpl',
        topSpeed: '165 km/h',
        fuelType: 'Petrol',
        length: '3845 mm',
        width: '1735 mm',
        height: '1530 mm',
        wheelbase: '2450 mm',
        weight: '875 kg',
        fuelTank: '37 L',
        abs: true,
        brakingSystem: 'Disc (Front) & Drum (Rear)',
        tyreType: 'Tubeless',
        warranty: '2 Years'
      },
      features: [
        '7-inch touchscreen',
        'Android Auto & Apple CarPlay',
        'Keyless entry',
        'Rear AC vents',
        'Steering mounted controls',
        'LED headlamps'
      ],
      colors: [
        { name: 'Pearl Arctic White', hex: '#ffffff' },
        { name: 'Solid Fire Red', hex: '#dc2626' },
        { name: 'Metallic Silky Silver', hex: '#9ca3af' }
      ],
      wishlist: false
    },
    {
      id: 8,
      name: 'City',
      brand: 'Honda',
      price: 1400000,
      type: 'car',
      category: 'Sedan',
      rating: 4.6,
      image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/134287/city-right-front-three-quarter.jpeg',
      images: [
        'https://imgd.aeplcdn.com/664x374/n/cw/ec/134287/city-right-front-three-quarter.jpeg',
        'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1549399735-cef2e2c3f638?q=80&w=1200&auto=format&fit=crop'
      ],
      specs: {
        engine: '1498cc Petrol',
        displacement: '1498cc',
        power: '119.35 bhp @ 6600 rpm',
        torque: '145 Nm @ 4300 rpm',
        mileage: '17 kmpl',
        topSpeed: '180 km/h',
        fuelType: 'Petrol',
        length: '4549 mm',
        width: '1748 mm',
        height: '1489 mm',
        wheelbase: '2600 mm',
        weight: '1107 kg',
        fuelTank: '40 L',
        abs: true,
        brakingSystem: 'Disc (Front & Rear)',
        tyreType: 'Tubeless',
        warranty: '3 Years'
      },
      features: [
        '8-inch touchscreen',
        'Honda Connect',
        'Wireless phone charger',
        'Auto climate control',
        'Leather upholstery',
        'Sunroof'
      ],
      colors: [
        { name: 'Golden Brown Metallic', hex: '#92400e' },
        { name: 'Lunar Silver Metallic', hex: '#9ca3af' },
        { name: 'Radiant Red Metallic', hex: '#dc2626' }
      ],
      wishlist: false
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public wishlist: WishlistService,
    private compare: CompareService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.vehicle = this.vehicles.filter(v => v.id === id)[0];

    if (this.vehicle) {
      this.selectedImage = this.vehicle.images[0];
      this.selectedColor = this.vehicle.colors[0];
      this.checkCompareStatus();
    }
  }

  selectImage(image: string) {
    this.selectedImage = image;
  }

  selectColor(color: any) {
    this.selectedColor = color;
  }

  toggleWishlist() {
    if (!this.vehicle) return;

    if (this.wishlist.isInWishlist(this.vehicle)) {
      this.wishlist.remove(this.vehicle);
    } else {
      this.wishlist.add(this.vehicle);
    }
  }

  addToCompare() {
    if (!this.vehicle) return;

    if (this.isInCompare) {
      this.compare.remove(this.vehicle);
    } else {
      this.compare.add(this.vehicle);
    }
    this.checkCompareStatus();
  }

  private checkCompareStatus() {
    this.isInCompare = this.vehicle ? this.compare.isInCompare(this.vehicle) : false;
  }

  shareVehicle() {
    if (navigator.share) {
      navigator.share({
        title: `${this.vehicle.brand} ${this.vehicle.name}`,
        text: `Check out this ${this.vehicle.brand} ${this.vehicle.name} for ₹${this.vehicle.price.toLocaleString()}`,
        url: window.location.href
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  }

  get similarVehicles() {
    if (!this.vehicle) return [];
    return this.vehicles
      .filter(v => v.type === this.vehicle.type && v.id !== this.vehicle.id)
      .slice(0, 3);
  }
}