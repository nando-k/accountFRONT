import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConfiguratorService } from '../../../../../core/services/configurator';

export interface NotificationItem {
	id: string;
	icon: string;
	title: string;
	description: string;
	time: string;
	read: boolean;
}

@Component({
	selector: 'app-notifications',
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		CommonModule
	],
	templateUrl: './notifications.html',
	styleUrl: './notifications.css'
})
export class Notifications {
	private readonly configurator = inject(ConfiguratorService);
	protected readonly opened = this.configurator.notificationsOpen;
	protected readonly items = computed<NotificationItem[]>(() => [
		{
			id: '1',
			icon: 'ni ni-email-83 text-success',
			title: 'Nuevo mensaje',
			description: 'Tienes un mensaje sin leer.',
			time: 'Hace 2 min',
			read: false
		},
		{
			id: '2',
			icon: 'ni ni-cart text-warning',
			title: 'Nuevo pedido',
			description: 'Se registró una nueva venta.',
			time: 'Hace 20 min',
			read: false
		},
		{
			id: '3',
			icon: 'ni ni-check-bold text-info',
			title: 'Proceso finalizado',
			description: 'La tarea terminó correctamente.',
			time: 'Hace 1 hora',
			read: true
		}
	]);
	toggle(): void {
		this.configurator.toggleNotifications();
	}
	close(): void {
		this.configurator.closeNotifications();
	}
	trackBy(_: number, item: NotificationItem): string {
		return item.id;
	}
}
