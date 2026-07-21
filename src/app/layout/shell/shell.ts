import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import {NgClass,NgStyle} from '@angular/common';
import {RouterOutlet} from '@angular/router';
import {Sidenav} from '../sidenav/sidenav';
import {Navbar} from '../navbar/navbar';
import {Footer} from '../footer/footer';
import {LayoutService} from '../../core/services/layout';

@Component({
	selector:'app-shell',
	standalone:true,
	changeDetection:ChangeDetectionStrategy.OnPush,
	imports:[
		NgClass,
		NgStyle,
		RouterOutlet,
		Sidenav,
		Navbar,
		Footer
	],
	templateUrl:'./shell.html',
	styleUrl:'./shell.css'
})
export class Shell{
	protected readonly layout=inject(LayoutService);
	protected readonly classes=computed(()=>({
		'main-content':true,
		'position-relative':true,
		'border-radius-lg':true
	}));

	protected readonly styles=computed(()=>({
		'margin-left.px':this.layout.contentMargin()
	}));
}
