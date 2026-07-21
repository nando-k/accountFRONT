import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
	selector: 'app-search',
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		FormsModule
	],
	templateUrl: './search.html',
	styleUrl: './search.css'
})
export class Search {
	protected readonly value = signal('');
	search(value: string): void {
		this.value.set(value);
	}
	clear(): void {
		this.value.set('');
	}
}
