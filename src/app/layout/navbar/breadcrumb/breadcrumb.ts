import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavigationService } from '../../../core/services/navigation';

@Component({
	selector: 'app-breadcrumb',
	standalone: true,
	imports: [
		RouterLink
	],
	templateUrl: './breadcrumb.html',
	styleUrl: './breadcrumb.css',
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class Breadcrumb {
	private readonly navigation = inject(NavigationService);
	protected readonly items = this.navigation.breadcrumbs;
	protected readonly title = computed(() => {
		const items = this.items();
		return items.length ? items.at(-1)?.title ?? 'Dashboard' : 'Dashboard';
	});
}
