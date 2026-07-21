import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CollapseDirective } from '../../../shared/directives/collapse';
import { LayoutService } from '../../../core/services/layout';
import { Search } from '../collapse/search/search';
import { Actions } from '../collapse/actions/actions';

@Component({
	selector: 'app-mobile-menu',
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		CommonModule,
		CollapseDirective,
		Search,
		Actions
	],
	templateUrl: './mobile-menu.html',
	styleUrl: './mobile-menu.css'
})
export class MobileMenu {
	protected readonly layout = inject(LayoutService);

	protected readonly collapsed = computed(() =>
		!this.layout.mobileMenu()
	);
}
