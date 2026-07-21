import {
	Directive,
	HostBinding,
	inject
} from '@angular/core';

import { LayoutService } from '../../core/services/layout';

@Directive({
	selector: '[appStickyNavbar]',
	standalone: true,
})

export class StickyNavbarDirective {
	private readonly layout = inject(LayoutService);

	@HostBinding('class.position-sticky')
	get sticky(): boolean {
		return this.layout.navbarFixed();
	}

	@HostBinding('class.top-1')
	get top(): boolean {
		return this.layout.navbarFixed();
	}

	@HostBinding('class.z-index-sticky')
	get zIndex(): boolean {
		return this.layout.navbarFixed();
	}

	@HostBinding('class.shadow-blur')
	get shadow(): boolean {
		return this.layout.navbarBlur();
	}

	@HostBinding('class.blur')
	get blur(): boolean {
		return this.layout.navbarBlur();
	}

	@HostBinding('class.shadow-none')
	get shadowNone(): boolean {
		return !this.layout.navbarBlur();
	}

	@HostBinding('attr.data-scroll')
	get dataScroll(): string {
		return this.layout.navbarBlur()
			? 'true'
			: 'false';
	}
}
