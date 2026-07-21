import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LayoutService } from '../../../core/services/layout';

@Component({
	selector: 'app-toggler',
	standalone: true,
	templateUrl: './toggler.html',
	styleUrl: './toggler.css',
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class Toggler {
	protected readonly layout = inject(LayoutService);
	toggle(): void {
		this.layout.toggleSidebar();
	}
}
