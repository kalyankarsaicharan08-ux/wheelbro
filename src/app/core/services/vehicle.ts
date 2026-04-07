import { Injectable } from '@angular/core';
import { ApiService } from './api';

@Injectable({
  providedIn: 'root'
})
export class VehicleService {

  constructor(private api: ApiService) {}

  getVehicles(type?: string) {
    return this.api.get(`vehicles${type ? '?type=' + type : ''}`);
  }
}