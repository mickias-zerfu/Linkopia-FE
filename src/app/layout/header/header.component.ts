import { Component, computed, signal } from '@angular/core';
import { NavigationStart, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../theme.service';
import { filter } from 'rxjs';

type UserRole = 'guest' | 'freelancer' | 'client' | 'admin';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  isMobileMenuOpen = signal(false);

  constructor(private theme: ThemeService, private router: Router) {
    // Close the mobile menu on any navigation (including back/forward)
    this.router.events
      .pipe(filter((e): e is NavigationStart => e instanceof NavigationStart))
      .subscribe(() => this.closeMobileMenu());
  }

toggleTheme() {
  this.theme.toggle();
}

isDark() {
  return this.theme.isDark();
}
  // TEMP: later this comes from AuthService / Store
  role = signal<UserRole>('guest');

  isGuest = computed(() => this.role() === 'guest');
  isFreelancer = computed(() => this.role() === 'freelancer');
  isClient = computed(() => this.role() === 'client');
  isAdmin = computed(() => this.role() === 'admin');
  toggleMobileMenu() {
    this.isMobileMenuOpen.update(v => !v);
  }

  closeMobileMenu() {
    this.isMobileMenuOpen.set(false);
  }
}
