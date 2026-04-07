import { Routes } from '@angular/router';
import { LandingPage } from './features/landing/landing-page/landing-page';

import { VehicleList } from './features/catalog/vehicles/vehicle-list/vehicle-list';
import { GearList } from './features/catalog/gear/gear-list/gear-list';
import { GearDetail } from './features/catalog/gear/gear-detail/gear-detail';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { VehicleDetail } from './features/catalog/vehicles/vehicle-detail/vehicle-detail';
import { ComparePage } from './features/compare/compare-page/compare-page';
import { WishlistPage } from './features/wishlist/wishlist-page/wishlist-page';
import { CartPage } from './features/cart/cart-page/cart-page';
import { ProfilePage } from './features/auth/profile/profile-page';
import { AboutPage } from './features/info/about-page/about-page';
import { ContactPage } from './features/info/contact-page/contact-page';
import { FaqPage } from './features/info/faq-page/faq-page';
import { HelpCenterPage } from './features/info/help-center-page/help-center-page';
import { ResourcesPage } from './features/info/resources-page/resources-page';
import { LegalPage } from './features/info/legal-page/legal-page';
import { AuthGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', component: LandingPage },
  { path: 'vehicles', component: VehicleList },
  { path: 'vehicle/:id', component: VehicleDetail },
  { path: 'gear/:id', component: GearDetail },
  { path: 'gear', component: GearList, pathMatch: 'full' },
  { path: 'compare', component: ComparePage, canActivate: [AuthGuard] },
  { path: 'wishlist', component: WishlistPage, canActivate: [AuthGuard] },
  { path: 'cart', component: CartPage },
  { path: 'profile', component: ProfilePage, canActivate: [AuthGuard] },
  { path: 'about', component: AboutPage },
  { path: 'contact', component: ContactPage },
  { path: 'faq', component: FaqPage },
  { path: 'help', component: HelpCenterPage },
  { path: 'resources', component: ResourcesPage },
  { path: 'legal', component: LegalPage },
  { path: 'login', component: Login },
  { path: 'register', component: Register }
];