import { ChangeDetectionStrategy, Component, Input, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CollapseDirective } from '../../../shared/directives/collapse';
import { RippleDirective } from '../../../shared/directives/ripple';
import { LayoutService } from '../../../core/services/layout';
import { NavigationItem, NavigationService } from '../../../core/services/navigation';

@Component({
	selector: 'app-sidenav-item',
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		CommonModule,
		RouterLink,
		RouterLinkActive,
		CollapseDirective,
		RippleDirective,
		SidenavItem
	],
	templateUrl: './sidenav-item.html',
	styleUrl: './sidenav-item.css'
})
export class SidenavItem {

	private readonly navigationService = inject(NavigationService);
	protected readonly layout = inject(LayoutService);

	@Input({ required: true })
	items: readonly NavigationItem[] = [];

	protected readonly mini = computed(() => this.layout.mini() && !this.layout.hovering());

	toggle(item: NavigationItem): void {
		if (item.disabled) {
			return;
		}
		if (item.children?.length) {
			this.navigationService.toggle(item.id);
			return;
		}
		this.navigationService.activate(item);
	}

	trackBy(_: number, item: NavigationItem): string {
		return item.id;
	}

}
