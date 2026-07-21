import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import {NgClass} from '@angular/common';
import {LayoutService} from '../../core/services/layout';
import { HoverExpandDirective } from '../../shared/directives/hover-expland';
import {SidenavLogo} from './sidenav-logo/sidenav-logo';
import {SidenavItem} from './sidenav-item/sidenav-item';

@Component({
	selector:'app-sidenav',
	standalone:true,
	changeDetection:ChangeDetectionStrategy.OnPush,
	imports:[
		NgClass,
		HoverExpandDirective,
		SidenavLogo,
		SidenavItem
	],
	templateUrl:'./sidenav.html',
	styleUrl:'./sidenav.css'
})
export class Sidenav{

	protected readonly layout=inject(LayoutService);

	protected readonly classes=computed(()=>({
		[this.layout.sidebarType()]:true,
		'g-sidenav-show':this.layout.visible(),
		'g-sidenav-hidden':!this.layout.visible(),
		'g-sidenav-mini':this.layout.mini(),
		'g-sidenav-pinned':this.layout.pinned(),
		'g-sidenav-hover':this.layout.hovering(),
		'g-sidenav-mobile':this.layout.mobile()
	}));

}
