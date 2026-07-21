import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RippleDirective } from '../../../shared/directives/ripple';
import { LayoutService } from '../../../core/services/layout';

@Component({
	selector: 'app-sidenav-logo',
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		RouterLink,
		RippleDirective
	],
	templateUrl: './sidenav-logo.html',
	styleUrl: './sidenav-logo.css'
})

export class SidenavLogo {
	protected readonly layout = inject(LayoutService);
	close(): void {
		this.layout.closeSidebar();
	}
}
