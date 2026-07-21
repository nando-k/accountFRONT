import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { ConfiguratorService } from '../../core/services/configurator';
import { ClickOutsideDirective } from '../../shared/directives/click-outside';
import { RippleDirective } from '../../shared/directives/ripple';

@Component({
	selector: 'app-configurator',
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		NgClass,
		ClickOutsideDirective,
		RippleDirective
	],
	templateUrl: './configurator.html',
	styleUrl: './configurator.css'
})
export class Configurator {
	protected readonly config = inject(ConfiguratorService);
	protected readonly opened = this.config.open;

	protected readonly classes = computed(() => ({
		'show': this.opened()
	}));

	protected readonly colors = [
		'primary',
		'dark',
		'info',
		'success',
		'warning',
		'danger'
	] as const;

	protected readonly types = [
		{ value: 'bg-white', label: 'White' },
		{ value: 'bg-default', label: 'Dark' },
		{ value: 'bg-transparent', label: 'Transparent' }
	] as const;

	close(): void {
		this.config.closePanel();
	}

	toggle(): void {
		this.config.togglePanel();
	}

	sidebarColor(color: any): void {
		this.config.setSidebarColor(color);
	}

	sidebarType(type: any): void {
		this.config.setSidebarType(type);
	}

	toggleMini(): void {
		this.config.toggleMini();
	}

	toggleNavbar(): void {
		this.config.toggleNavbarFixed();
	}

	toggleDark(): void {
		this.config.toggleDarkMode();
	}

	reset(): void {
		this.config.reset();
	}
}
