import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { LayoutService } from '../../core/services/layout';
import { StickyNavbarDirective } from '../../shared/directives/sticky-navbar';
import { Breadcrumb } from './breadcrumb/breadcrumb';
import { Toggler } from './toggler/toggler';
import { Collapse } from './collapse/collapse';
import { MobileMenu } from './mobile-menu/mobile-menu';

@Component({
	selector: 'app-navbar',
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		NgClass,
		StickyNavbarDirective,
		Breadcrumb,
		Toggler,
		Collapse,
		MobileMenu
	],
	templateUrl: './navbar.html',
	styleUrl: './navbar.css'
})
export class Navbar {
	protected readonly layout = inject(LayoutService);

	protected readonly classes = computed(() => ({
		'navbar': true,
		'navbar-main': true,
		'navbar-expand-lg': true,
		'px-0': true,
		'mx-4': true,
		'border-radius-xl': true,
		'position-sticky': this.layout.navbarFixed(),
		'top-1': this.layout.navbarFixed(),
		'z-index-sticky': this.layout.navbarFixed(),
		'blur': this.layout.navbarBlur(),
		'shadow-blur': this.layout.navbarBlur()
	}));
}
