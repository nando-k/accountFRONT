import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RippleDirective } from '../../../../../shared/directives/ripple';
import { ConfiguratorService } from '../../../../../core/services/configurator';

@Component({
	selector: 'app-settings',
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		RippleDirective
	],
	templateUrl: './settings.html',
	styleUrl: './settings.css'
})
export class Settings {
	private readonly configurator = inject(ConfiguratorService);

	open(): void {
		this.configurator.togglePanel();
	}
}
