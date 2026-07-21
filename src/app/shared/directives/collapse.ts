import { Directive, ElementRef, Renderer2, afterNextRender, effect, inject, input } from '@angular/core';

@Directive({
	selector: '[appCollapse]',
	standalone: true,
})

export class CollapseDirective {
	private readonly element = inject(ElementRef<HTMLElement>);
	private readonly renderer = inject(Renderer2);
	readonly collapsed = input(false, {
		alias: 'appCollapse'
	});

	constructor() {
		const el = this.element.nativeElement;
		this.renderer.setStyle(
			el,
			'overflow',
			'hidden'
		);

		this.renderer.setStyle(
			el,
			'transition',
			'height .25s ease'
		);

		afterNextRender(() => {
			this.sync(true);
		});

		effect(() => {
			this.collapsed();
			queueMicrotask(() => {
				this.sync(false);
			});
		});
	}

	private sync(initial: boolean): void {
		const el = this.element.nativeElement;
		if (this.collapsed()) {
			this.close(el);
			return;
		}

		this.open(
			el,
			initial
		);
	}

	private open(el: HTMLElement, initial: boolean): void {
		const height = el.scrollHeight;
		this.renderer.addClass(
			el,
			'show'
		);

		if (initial) {
			this.renderer.removeStyle(
				el,
				'height'
			);
			return;
		}

		this.renderer.setStyle(
			el,
			'height',
			'0px'
		);

		requestAnimationFrame(() => {
			this.renderer.setStyle(
				el,
				'height',
				`${height}px`
			);
			this.waitTransition(el);
		});
	}

	private close(el: HTMLElement): void {
		const height = el.scrollHeight;
		this.renderer.setStyle(
			el,
			'height',
			`${height}px`
		);

		requestAnimationFrame(() => {
			this.renderer.setStyle(
				el,
				'height',
				'0px'
			);
			this.renderer.removeClass(
				el,
				'show'
			);
		});
	}

	private waitTransition(el: HTMLElement): void {
		const end = () => {
			this.renderer.removeStyle(
				el,
				'height'
			);
			el.removeEventListener(
				'transitionend',
				end
			);
		};

		el.addEventListener(
			'transitionend',
			end,
			{
				once: true
			}
		);
	}
}
