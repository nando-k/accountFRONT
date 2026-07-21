import {
	computed,
	effect,
	Injectable,
	inject,
	signal
} from '@angular/core';

import { BreakpointService } from './breakpoint';
import { ConfiguratorService } from './configurator';
import { NavigationService } from './navigation';
import { WindowService } from './window';

@Injectable({
	providedIn: 'root',
})

export class LayoutService {
	private readonly breakpoint = inject(BreakpointService);
	private readonly configurator = inject(ConfiguratorService);
	private readonly navigationService = inject(NavigationService);
	private readonly window = inject(WindowService);

	constructor() {
		effect(() => {
			if (this.mobile()) {
				this.hovering.set(false);
			}
		});

		effect(() => {
			if (!this.visible()) {
				this.opened.set(false);
			}
		});
	}

	/*
	|--------------------------------------------------------------------------
	| Sidebar State
	|--------------------------------------------------------------------------
	*/
	readonly pinned = signal(true);
	readonly hovering = signal(false);
	readonly opened = signal(false);
	private readonly mobileMenuSignal = signal(false);
	readonly mobileMenu = this.mobileMenuSignal.asReadonly();

	/*
	|--------------------------------------------------------------------------
	| Responsive
	|--------------------------------------------------------------------------
	*/
	readonly mobile = computed(() =>
		this.breakpoint.mobile()
	);

	readonly tablet = computed(() =>
		this.breakpoint.tablet()
	);

	readonly desktop = computed(() =>
		this.breakpoint.desktop()
	);

	readonly viewport = computed(() => ({
		mobile: this.mobile(),
		tablet: this.tablet(),
		desktop: this.desktop()
	}));

	/*
	|--------------------------------------------------------------------------
	| Navbar
	|--------------------------------------------------------------------------
	*/

	readonly navbar = computed(() => ({
		fixed: this.configurator.navbarFixed(),
		blur: this.window.scrolling(),
		transparent: !this.window.scrolling()
	}));

	readonly navbarClasses = computed(() => ({
		'position-sticky': this.navbar().fixed,
		'blur': this.navbar().blur,
		'shadow-blur': this.navbar().blur
	}));

	openMobileMenu(): void {
		this.mobileMenuSignal.set(true);
	}

	closeMobileMenu(): void {
		this.mobileMenuSignal.set(false);
	}

	toggleMobileMenu(): void {
		this.mobileMenuSignal.update(v => !v);
	}

	closeOverlays(): void {
		this.mobileMenuSignal.set(false);
		this.configurator.closePanel();
		this.configurator.closeNotifications();
	}

	/*
	|--------------------------------------------------------------------------
	| Sidebar
	|--------------------------------------------------------------------------
	*/
	readonly mini = computed(() =>
		this.configurator.sidebarMini()
	);

	readonly expanded = computed(() => {
		if (this.mobile()) {
			return false;
		}
		return (
			!this.mini() ||
			this.hovering()
		);
	});

	readonly visible = computed(() => {
		if (this.mobile()) {
			return this.opened();
		}
		return this.pinned();
	});

	readonly overlay = computed(() =>
		this.mobile() &&
		this.opened()
	);

	readonly contentMargin = computed(() => {
		if (this.mobile()) {
			return 0;
		}

		if (this.hovering()) {
			return 274;
		}

		return this.mini()
			? 104
			: 274;
	});

	readonly sidebar = computed(() => ({
		visible: this.visible(),
		expanded: this.expanded(),
		mini: this.mini(),
		pinned: this.pinned(),
		hovering: this.hovering(),
		type: this.configurator.sidebarType(),
		color: this.configurator.sidebarColor()
	}));

	readonly sidenavClasses = computed(() => ({
		'g-sidenav-show': this.sidebar().visible,
		'g-sidenav-hidden': !this.sidebar().visible,
		'g-sidenav-pinned': this.sidebar().pinned,
		'g-sidenav-mini': this.sidebar().mini

	}));

	readonly bodyClasses = computed(() => ({
		'g-sidenav-show': this.sidebar().visible,
		'g-sidenav-hidden': !this.sidebar().visible,
		'g-sidenav-pinned': this.sidebar().pinned,
		'g-sidenav-mini': this.sidebar().mini
	}));

	/*
	|--------------------------------------------------------------------------
	| Configurator
	|--------------------------------------------------------------------------
	*/
	readonly sidebarType = computed(() =>
		this.sidebar().type
	);

	readonly sidebarColor = computed(() =>
		this.sidebar().color
	);

	readonly darkMode = computed(() =>
		this.configurator.darkMode()
	);

	readonly navbarFixed = computed(() =>
		this.navbar().fixed
	);

	readonly navbarBlur = computed(() =>
		this.window.scrolling()
	);

	readonly navbarTransparent = computed(() =>
		!this.window.scrolling()
	);

	/*
	|--------------------------------------------------------------------------
	| Navigation
	|--------------------------------------------------------------------------
	*/
	readonly navigation = computed(() =>
		this.navigationService.menu()
	);

	/*
	|--------------------------------------------------------------------------
	| Sidebar Actions
	|--------------------------------------------------------------------------
	*/
	openSidebar(): void {
		if (this.mobile()) {
			this.opened.set(true);
			return;
		}
		this.pinned.set(true);
	}

	closeSidebar(): void {
		if (this.mobile()) {
			this.opened.set(false);
			return;
		}
		this.pinned.set(false);
	}

	toggleSidebar(): void {
		if (this.mobile()) {
			this.opened.update(v => !v);
			this.mobileMenuSignal.set(false);
			return;
		}
		this.configurator.toggleMini();
	}

	expandMiniSidebar(): void {
		if (
			this.mobile() ||
			!this.mini()
		) {
			return;
		}
		this.hovering.set(true);
	}

	collapseMiniSidebar(): void {
		this.hovering.set(false);
	}

	reset(): void {
		this.hovering.set(false);
		this.opened.set(false);
		this.pinned.set(true);
		this.mobileMenuSignal.set(false);
	}
}
