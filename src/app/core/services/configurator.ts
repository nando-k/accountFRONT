import { computed, effect, Injectable, inject, signal } from '@angular/core';
import { StorageService } from './storage';

export type SidebarType = 'bg-white' | 'bg-transparent' | 'bg-default';
export type SidebarColor = 'primary' | 'dark' | 'info' | 'success' | 'warning' | 'danger';

export interface ConfiguratorState {
	open: boolean;
	notificationsOpen: boolean;
	sidebarType: SidebarType;
	sidebarColor: SidebarColor;
	sidebarMini: boolean;
	navbarFixed: boolean;
	darkMode: boolean;
}

@Injectable({
	providedIn: 'root',
})

export class ConfiguratorService {
	private readonly storage = inject(StorageService);

	private readonly defaults: ConfiguratorState = {
		open: false,
		notificationsOpen: false,
		sidebarType: 'bg-white',
		sidebarColor: 'primary',
		sidebarMini: false,
		navbarFixed: true,
		darkMode: false
	};

	private readonly state = signal<ConfiguratorState>(
		this.storage.loadConfigurator(this.defaults)
	);

	readonly notificationsOpen = computed(() =>
		this.state().notificationsOpen
	);

	constructor() {
		effect(() => {
			this.storage.saveConfigurator(this.state());
		});
	}

	readonly config = computed(() => this.state());

	readonly panel = computed(() => ({
		open: this.state().open
	}));

	openNotifications(): void {
		this.patch({
			notificationsOpen: true
		});
	}

	closeNotifications(): void {
		this.patch({
			notificationsOpen: false
		});
	}

	toggleNotifications(): void {
		this.patch({
			notificationsOpen: !this.notificationsOpen()
		});
	}

	readonly sidebar = computed(() => ({
		type: this.state().sidebarType,
		color: this.state().sidebarColor,
		mini: this.state().sidebarMini
	}));

	readonly navbar = computed(() => ({
		fixed: this.state().navbarFixed
	}));

	readonly theme = computed(() => ({
		dark: this.state().darkMode
	}));

	readonly open = computed(() => this.panel().open);
	readonly sidebarType = computed(() => this.sidebar().type);
	readonly sidebarColor = computed(() => this.sidebar().color);
	readonly sidebarMini = computed(() => this.sidebar().mini);
	readonly navbarFixed = computed(() => this.navbar().fixed);
	readonly darkMode = computed(() => this.theme().dark);

	openPanel(): void {
		this.patch({ open: true });
	}

	closePanel(): void {
		this.patch({ open: false });
	}

	togglePanel(): void {
		this.patch({ open: !this.open() });
	}

	setSidebarType(type: SidebarType): void {
		this.patch({ sidebarType: type });
	}

	setSidebarColor(color: SidebarColor): void {
		this.patch({ sidebarColor: color });
	}

	setMini(value: boolean): void {
		this.patch({ sidebarMini: value });
	}

	toggleMini(): void {
		this.patch({ sidebarMini: !this.sidebarMini() });
	}

	setNavbarFixed(value: boolean): void {
		this.patch({ navbarFixed: value });
	}

	toggleNavbarFixed(): void {
		this.patch({ navbarFixed: !this.navbarFixed() });
	}

	setDarkMode(value: boolean): void {
		this.patch({ darkMode: value });
	}

	toggleDarkMode(): void {
		this.patch({ darkMode: !this.darkMode() });
	}

	reset(): void {
		this.state.set(this.defaults);
	}

	private patch(value: Partial<ConfiguratorState>): void {
		this.state.update(state => ({
			...state,
			...value
		}));
	}
}
