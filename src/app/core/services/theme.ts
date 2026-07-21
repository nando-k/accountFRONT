import {DOCUMENT} from '@angular/common';
import {
	effect,
	Injectable,
	Renderer2,
	RendererFactory2,
	inject
} from '@angular/core';
import {ConfiguratorService} from './configurator';

@Injectable({
	providedIn:'root'
})
export class ThemeService{

	private readonly document=inject(DOCUMENT);
	private readonly configurator=inject(ConfiguratorService);
	private readonly renderer:Renderer2;

	constructor(rendererFactory:RendererFactory2){
		this.renderer=rendererFactory.createRenderer(null,null);
		effect(()=>this.apply());
	}

	readonly theme=this.configurator.theme;
	readonly darkMode=this.configurator.darkMode;

	enableDarkMode():void{
		this.configurator.setDarkMode(true);
	}

	disableDarkMode():void{
		this.configurator.setDarkMode(false);
	}

	toggleDarkMode():void{
		this.configurator.toggleDarkMode();
	}

	private apply():void{

		const dark=this.darkMode();

		this.class(this.document.body,'dark-version',dark);
		this.class(this.document.documentElement,'dark',dark);

		this.document.documentElement.style.setProperty(
			'color-scheme',
			dark?'dark':'light'
		);

		this.document.documentElement.setAttribute(
			'data-bs-theme',
			dark?'dark':'light'
		);

	}

	private class(
		element:HTMLElement,
		className:string,
		enabled:boolean
	):void{

		if(enabled){

			this.renderer.addClass(
				element,
				className
			);

			return;

		}

		this.renderer.removeClass(
			element,
			className
		);
	}
}
