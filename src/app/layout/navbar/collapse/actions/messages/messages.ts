import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RippleDirective } from '../../../../../shared/directives/ripple';

interface MessageItem {
	id: number;
	avatar: string;
	title: string;
	text: string;
	time: string;
}

@Component({
	selector: 'app-messages',
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		CommonModule,
		RippleDirective
	],
	templateUrl: './messages.html',
	styleUrl: './messages.css'
})
export class Messages {
	protected readonly opened = signal(false);
	protected readonly items = signal<MessageItem[]>([
		{
			id: 1,
			avatar: 'assets/img/team-2.jpg',
			title: 'Nuevo mensaje',
			text: 'Tienes un mensaje pendiente.',
			time: '2 min'
		},
		{
			id: 2,
			avatar: 'assets/img/team-3.jpg',
			title: 'Reunión',
			text: 'Reunión programada a las 15:00.',
			time: '20 min'
		},
		{
			id: 3,
			avatar: 'assets/img/team-4.jpg',
			title: 'Sistema',
			text: 'La sincronización finalizó correctamente.',
			time: '1 h'
		}
	]);

	toggle(): void {
		this.opened.update(v => !v);
	}

	close(): void {
		this.opened.set(false);
	}

	trackBy(_: number, item: MessageItem): number {
		return item.id;
	}
}
