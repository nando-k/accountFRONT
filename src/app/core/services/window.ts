import {DOCUMENT} from '@angular/common';
import {DestroyRef,Injectable,inject,signal,computed} from '@angular/core';
import {toSignal,takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {fromEvent,merge,of} from 'rxjs';
import {map,startWith,throttleTime} from 'rxjs/operators';
import {BreakpointService} from './breakpoint';

export interface WindowState{
	width:number;
	height:number;
	scrollY:number;
	scrolling:boolean;
	portrait:boolean;
	landscape:boolean;
	canHover:boolean;
	coarsePointer:boolean;
}

@Injectable({
	providedIn:'root'
})

export class WindowService{
	private readonly document=inject(DOCUMENT);
	private readonly destroyRef=inject(DestroyRef);
	private readonly breakpoint=inject(BreakpointService);

	private get win():Window{
		return this.document.defaultView!;
	}

	private readonly state=signal<WindowState>({
		width:this.win.innerWidth,
		height:this.win.innerHeight,
		scrollY:this.win.scrollY,
		scrolling:this.win.scrollY>0,
		portrait:this.win.innerHeight>this.win.innerWidth,
		landscape:this.win.innerWidth>=this.win.innerHeight,
		canHover:this.win.matchMedia('(hover:hover)').matches,
		coarsePointer:this.win.matchMedia('(pointer:coarse)').matches
	});

	constructor(){
		this.breakpoint.update(this.win.innerWidth,this.win.innerHeight);
		this.listenResize();
		this.listenScroll();
	}

	readonly window=computed(()=>this.state());

	readonly width=computed(()=>this.state().width);
	readonly height=computed(()=>this.state().height);

	readonly scrollY=computed(()=>this.state().scrollY);
	readonly scrolling=computed(()=>this.state().scrolling);

	readonly portrait=computed(()=>this.state().portrait);
	readonly landscape=computed(()=>this.state().landscape);

	readonly canHover=computed(()=>this.state().canHover);
	readonly coarsePointer=computed(()=>this.state().coarsePointer);

	private listenResize():void{
		fromEvent(this.win,'resize').pipe(
			startWith(null),
			throttleTime(40,undefined,{leading:true,trailing:true}),
			map(()=>({
				width:this.win.innerWidth,
				height:this.win.innerHeight,
				portrait:this.win.innerHeight>this.win.innerWidth,
				landscape:this.win.innerWidth>=this.win.innerHeight,
				canHover:this.win.matchMedia('(hover:hover)').matches,
				coarsePointer:this.win.matchMedia('(pointer:coarse)').matches
			})),
			takeUntilDestroyed(this.destroyRef)
		).subscribe(state=>{
			this.breakpoint.update(state.width,state.height);
			this.state.update(current=>({
				...current,
				...state
			}));
		});
	}

	private listenScroll():void{
		fromEvent(this.win,'scroll').pipe(
			startWith(null),
			throttleTime(10,undefined,{leading:true,trailing:true}),
			map(()=>({
				scrollY:this.win.scrollY,
				scrolling:this.win.scrollY>0
			})),
			takeUntilDestroyed(this.destroyRef)
		).subscribe(state=>{
			this.state.update(current=>({
				...current,
				...state
			}));
		});
	}
}
