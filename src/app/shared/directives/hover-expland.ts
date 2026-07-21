import {
	DestroyRef,
	Directive,
	ElementRef,
	inject
} from '@angular/core';

import { fromEvent } from 'rxjs';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { LayoutService } from '../../core/services/layout';

@Directive({
	selector: '[appHoverExpand]',
	standalone: true,
})
export class HoverExpandDirective {
	private readonly element = inject(ElementRef<HTMLElement>);
	private readonly layout = inject(LayoutService);
	private readonly destroyRef = inject(DestroyRef);

	constructor() {
		fromEvent(
			this.element.nativeElement,
			'mouseenter'
		)
		.pipe(
			takeUntilDestroyed(
				this.destroyRef
			)
		)
		.subscribe(() => {
			if (
				this.layout.mobile() ||
				!this.layout.mini()
			) {
				return;
			}
			this.layout.expandMiniSidebar();
		});

		fromEvent(
			this.element.nativeElement,
			'mouseleave'
		)
		.pipe(
			takeUntilDestroyed(
				this.destroyRef
			)
		)
		.subscribe(() => {
			if (
				this.layout.mobile() ||
				!this.layout.mini()
			) {
				return;
			}
			this.layout.collapseMiniSidebar();
		});
	}
}
