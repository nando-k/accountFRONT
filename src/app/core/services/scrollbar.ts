import {DOCUMENT} from '@angular/common';
import {
	computed,
	Injectable,
	inject,
	signal
} from '@angular/core';

export interface ScrollState{
	element:HTMLElement|null;
	top:number;
	left:number;
	height:number;
	width:number;
	scrollHeight:number;
	scrollWidth:number;
	atTop:boolean;
	atBottom:boolean;
	atLeft:boolean;
	atRight:boolean;
}

@Injectable({
	providedIn:'root'
})
export class ScrollbarService{
	private readonly document=inject(DOCUMENT);
	private readonly listeners=new WeakMap<HTMLElement,EventListener>();
	private readonly states=new WeakMap<HTMLElement,ScrollState>();

	private readonly state=signal<ScrollState>({
		element:null,
		top:0,
		left:0,
		height:0,
		width:0,
		scrollHeight:0,
		scrollWidth:0,
		atTop:true,
		atBottom:false,
		atLeft:true,
		atRight:false
	});

	readonly scroll=computed(()=>this.state());
	readonly active=computed(()=>this.state().element);
	readonly atTop=computed(()=>this.state().atTop);
	readonly atBottom=computed(()=>this.state().atBottom);
	readonly atLeft=computed(()=>this.state().atLeft);
	readonly atRight=computed(()=>this.state().atRight);

	attach(element:HTMLElement):void{

		if(this.listeners.has(element)){
			return;
		}

		const listener=()=>this.update(element);
		element.addEventListener('scroll',listener,{passive:true});
		this.listeners.set(element,listener);
		this.update(element);

	}

	detach(element:HTMLElement):void{
		const listener=this.listeners.get(element);

		if(!listener){
			return;
		}

		element.removeEventListener('scroll',listener);
		this.listeners.delete(element);
		this.states.delete(element);

		if(this.active()===element){

			this.state.set({
				element:null,
				top:0,
				left:0,
				height:0,
				width:0,
				scrollHeight:0,
				scrollWidth:0,
				atTop:true,
				atBottom:false,
				atLeft:true,
				atRight:false
			});
		}
	}

	position(element:HTMLElement):ScrollState{
		return this.states.get(element)??this.calculate(element);
	}

	scrollToTop(element:HTMLElement,smooth=true):void{
		element.scrollTo({
			top:0,
			behavior:smooth?'smooth':'instant'
		});
	}

	scrollToBottom(element:HTMLElement,smooth=true):void{
		element.scrollTo({
			top:element.scrollHeight,
			behavior:smooth?'smooth':'instant'
		});
	}

	scrollToLeft(element:HTMLElement,smooth=true):void{
		element.scrollTo({
			left:0,
			behavior:smooth?'smooth':'instant'
		});
	}

	scrollToRight(element:HTMLElement,smooth=true):void{
		element.scrollTo({
			left:element.scrollWidth,
			behavior:smooth?'smooth':'instant'
		});
	}

	scrollIntoView(element:HTMLElement,block:ScrollLogicalPosition='nearest'):void{
		element.scrollIntoView({
			behavior:'smooth',
			block,
			inline:'nearest'
		});
	}

	windowTop(smooth=true):void{
		this.document.defaultView?.scrollTo({
			top:0,
			behavior:smooth?'smooth':'instant'
		});
	}

	windowBottom(smooth=true):void{
		this.document.defaultView?.scrollTo({
			top:this.document.documentElement.scrollHeight,
			behavior:smooth?'smooth':'instant'
		});
	}

	private update(element:HTMLElement):void{
		const state=this.calculate(element);
		this.states.set(element,state);
		this.state.set(state);
	}

	private calculate(element:HTMLElement):ScrollState{
		const top=element.scrollTop;
		const left=element.scrollLeft;
		const height=element.clientHeight;
		const width=element.clientWidth;
		const scrollHeight=element.scrollHeight;
		const scrollWidth=element.scrollWidth;

		return{
			element,
			top,
			left,
			height,
			width,
			scrollHeight,
			scrollWidth,
			atTop:top<=0,
			atBottom:top+height>=scrollHeight-1,
			atLeft:left<=0,
			atRight:left+width>=scrollWidth-1
		};
	}
}
