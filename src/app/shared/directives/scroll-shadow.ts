import {
	Directive,
	ElementRef,
	HostBinding,
	HostListener,
	AfterViewInit,
	inject
} from '@angular/core';

@Directive({
	selector: '[appScrollShadow]',
	standalone: true,
})
export class ScrollShadowDirective implements AfterViewInit {

	private readonly element = inject(ElementRef<HTMLElement>);

	@HostBinding('class.scroll-top')
	protected atTop = true;

	@HostBinding('class.scroll-bottom')
	protected atBottom = false;

	ngAfterViewInit(): void {

		queueMicrotask(() => this.update());

	}

	@HostListener('scroll')
	onScroll(): void {

		this.update();

	}

	private update(): void {
		const element = this.element.nativeElement;
		const scrollTop = element.scrollTop;
		const maxScroll = element.scrollHeight - element.clientHeight;

		this.atTop = scrollTop <= 0;
		this.atBottom = scrollTop >= maxScroll - 1;
	}
}
