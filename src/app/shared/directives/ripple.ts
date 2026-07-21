import {
	Directive,
	ElementRef,
	HostListener,
	Renderer2,
	inject
} from '@angular/core';

@Directive({
	selector: '[appRipple]',
	standalone: true,
})

export class RippleDirective {
	private readonly element = inject(ElementRef<HTMLElement>);
	private readonly renderer = inject(Renderer2);

	constructor() {

		this.renderer.setStyle(
			this.element.nativeElement,
			'position',
			'relative'
		);

		this.renderer.setStyle(
			this.element.nativeElement,
			'overflow',
			'hidden'
		);
	}

	@HostListener('pointerdown', ['$event'])
	onPointerDown(event: PointerEvent): void {

		const host = this.element.nativeElement;
		const rect = host.getBoundingClientRect();
		const size = Math.max(rect.width, rect.height);
		const ripple = this.renderer.createElement('span');
		const x = event.clientX - rect.left - size / 2;
		const y = event.clientY - rect.top - size / 2;

		this.renderer.setStyle(ripple, 'position', 'absolute');
		this.renderer.setStyle(ripple, 'border-radius', '50%');
		this.renderer.setStyle(ripple, 'pointer-events', 'none');
		this.renderer.setStyle(ripple, 'width', `${size}px`);
		this.renderer.setStyle(ripple, 'height', `${size}px`);
		this.renderer.setStyle(ripple, 'left', `${x}px`);
		this.renderer.setStyle(ripple, 'top', `${y}px`);
		this.renderer.setStyle(ripple, 'transform', 'scale(0)');
		this.renderer.setStyle(ripple, 'opacity', '.25');
		this.renderer.setStyle(ripple, 'background', 'currentColor');
		this.renderer.setStyle(
			ripple,
			'transition',
			'transform .45s ease, opacity .6s ease'
		);

		this.renderer.appendChild(host, ripple);
		requestAnimationFrame(() => {
			this.renderer.setStyle(
				ripple,
				'transform',
				'scale(4)'
			);
			this.renderer.setStyle(
				ripple,
				'opacity',
				'0'
			);
		});

		setTimeout(() => {
			if (host.contains(ripple)) {
				this.renderer.removeChild(
					host,
					ripple
				);
			}
		}, 650);
	}

	/*ngOnDestroy(): void {
		this.element.nativeElement
			.querySelectorAll<HTMLElement>('span')
			.forEach((span: HTMLElement) => span.remove());

		// this.element.nativeElement
		// 	.querySelectorAll('span')
		// 	.forEach((span: { remove: () => any; }) => span.remove());
	}*/
}
