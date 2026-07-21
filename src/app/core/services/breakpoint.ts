import {
	computed,
	Injectable,
	signal
} from '@angular/core';

export type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

export interface BreakpointState {
	width: number;
	height: number;
	current: Breakpoint;
	mobile: boolean;
	tablet: boolean;
	desktop: boolean;
	touch: boolean;
	hover: boolean;
}

@Injectable({
	providedIn: 'root',
})

export class BreakpointService {
	readonly XS = 0;
	readonly SM = 576;
	readonly MD = 768;
	readonly LG = 992;
	readonly XL = 1200;
	readonly XXL = 1400;

	private readonly state = signal<BreakpointState>({
		width: 0,
		height: 0,
		current: 'xs',
		mobile: true,
		tablet: false,
		desktop: false,
		touch: true,
		hover: false
	});

	readonly viewport = computed(() => ({
		width: this.state().width,
		height: this.state().height
	}));

	readonly responsive = computed(() => ({
		current: this.state().current,
		mobile: this.state().mobile,
		tablet: this.state().tablet,
		desktop: this.state().desktop,
		touch: this.state().touch,
		hover: this.state().hover
	}));

	readonly width = computed(() => this.viewport().width);
	readonly height = computed(() => this.viewport().height);

	readonly current = computed(() => this.responsive().current);
	readonly mobile = computed(() => this.responsive().mobile);
	readonly tablet = computed(() => this.responsive().tablet);
	readonly desktop = computed(() => this.responsive().desktop);
	readonly touch = computed(() => this.responsive().touch);
	readonly hover = computed(() => this.responsive().hover);

	update(width: number, height: number): void {

		const current = this.resolve(width);

		this.state.set({
			width,
			height,
			current,
			mobile: width < this.MD,
			tablet: width >= this.MD && width < this.XL,
			desktop: width >= this.XL,
			touch: width < this.XL,
			hover: width >= this.XL
		});

	}

	is(breakpoint: Breakpoint): boolean {
		return this.current() === breakpoint;
	}

	up(breakpoint: Breakpoint): boolean {
		return this.width() >= this.valueOf(breakpoint);
	}

	down(breakpoint: Breakpoint): boolean {
		return this.width() < this.valueOf(breakpoint);
	}

	between(min: Breakpoint, max: Breakpoint): boolean {
		const width = this.width();
		return width >= this.valueOf(min) && width < this.valueOf(max);
	}

	private resolve(width: number): Breakpoint {

		if (width >= this.XXL) return 'xxl';
		if (width >= this.XL) return 'xl';
		if (width >= this.LG) return 'lg';
		if (width >= this.MD) return 'md';
		if (width >= this.SM) return 'sm';
		return 'xs';

	}

	private valueOf(breakpoint: Breakpoint): number {

		switch (breakpoint) {
			case 'xs': return this.XS;
			case 'sm': return this.SM;
			case 'md': return this.MD;
			case 'lg': return this.LG;
			case 'xl': return this.XL;
			case 'xxl': return this.XXL;
		}

	}
}
