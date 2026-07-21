import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CollapseDirective } from '../../../shared/directives/collapse';
import { LayoutService } from '../../../core/services/layout';
import { Search } from './search/search';
import { Actions } from './actions/actions';

@Component({
	selector: 'app-collapse',
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		CollapseDirective,
		Search,
		Actions
	],
	templateUrl: './collapse.html',
	styleUrl: './collapse.css'
})
export class Collapse {
	protected readonly layout = inject(LayoutService);
}
