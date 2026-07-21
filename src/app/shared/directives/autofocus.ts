import {
	AfterViewInit,
	Directive,
	ElementRef,
	Input,
	inject
} from '@angular/core';

@Directive({
	selector: '[appAutofocus]',
	standalone: true,
})
export class AutofocusDirective implements AfterViewInit {
	private readonly element = inject(
		ElementRef<HTMLElement>
	);

	@Input()
	appAutofocus = true;

	@Input()
	appAutofocusDelay = 0;

	ngAfterViewInit(): void {
		if (!this.appAutofocus) {
			return;
		}
		setTimeout(() => {
			this.element.nativeElement.focus();
		}, this.appAutofocusDelay);
	}
}
