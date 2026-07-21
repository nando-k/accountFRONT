import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {NgClass} from '@angular/common';
import {Shell} from '../shell/shell';
import {Configurator} from '../configurator/configurator';
import {LayoutService} from '../../core/services/layout';

@Component({
	selector:'app-host',
	standalone:true,
	changeDetection:ChangeDetectionStrategy.OnPush,
	imports:[
		NgClass,
		Shell,
		Configurator
	],
	templateUrl:'./host.html',
	styleUrl:'./host.css'
})

export class Host{
	protected readonly layout=inject(LayoutService);
	protected readonly body=this.layout.bodyClasses;
	protected readonly overlay=this.layout.overlay;
	closeSidebar():void{
		this.layout.closeSidebar();
	}
}
