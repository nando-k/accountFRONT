import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
	selector: 'app-user',
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		RouterLink
	],
	templateUrl: './user.html',
	styleUrl: './user.css'
})
export class User {
	readonly name = input('Iniciar sesión');
	readonly avatar = input<string | null>(null);
}
