import { ChangeDetectionStrategy, Component } from '@angular/core';
import { User } from './user/user';
import { Notifications } from './notifications/notifications';
import { Messages } from './messages/messages';
import { Settings } from './settings/settings';

@Component({
	selector: 'app-actions',
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		User,
		Notifications,
		Messages,
		Settings
	],
	templateUrl: './actions.html',
	styleUrl: './actions.css'
})
export class Actions { }
