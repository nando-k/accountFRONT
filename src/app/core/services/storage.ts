import {Injectable,PLATFORM_ID,inject} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';

@Injectable({
	providedIn:'root'
})
export class StorageService{
	private readonly platformId=inject(PLATFORM_ID);
	private readonly prefix='argon-ng';

	private get enabled():boolean{
		return isPlatformBrowser(this.platformId);
	}

	private namespace(key:string):string{
		return `${this.prefix}:${key}`;
	}

	has(key:string):boolean{
		if(!this.enabled)return false;
		return localStorage.getItem(this.namespace(key))!==null;
	}

	get<T>(key:string,fallback:T):T{
		if(!this.enabled)return fallback;
		try{
			const value=localStorage.getItem(this.namespace(key));
			return value===null
				?fallback
				:JSON.parse(value) as T;
		}catch{
			return fallback;
		}
	}

	set<T>(key:string,value:T):void{
		if(!this.enabled)return;
		localStorage.setItem(
			this.namespace(key),
			JSON.stringify(value)
		);
	}

	remove(key:string):void{
		if(!this.enabled)return;
		localStorage.removeItem(
			this.namespace(key)
		);
	}

	clear():void{
		if(!this.enabled)return;
		const prefix=`${this.prefix}:`;
		for(const key of Object.keys(localStorage)){
			if(key.startsWith(prefix)){
				localStorage.removeItem(key);
			}
		}
	}

	keys():string[]{
		if(!this.enabled)return[];
		const prefix=`${this.prefix}:`;
		return Object.keys(localStorage)
			.filter(key=>key.startsWith(prefix))
			.map(key=>key.substring(prefix.length));
	}

	save<T>(section:string,value:T):void{
		this.set(section,value);
	}

	load<T>(section:string,fallback:T):T{
		return this.get(section,fallback);
	}

	saveConfigurator<T>(value:T):void{
		this.save('configurator',value);
	}

	loadConfigurator<T>(fallback:T):T{
		return this.load('configurator',fallback);
	}

	saveNavigation<T>(value:T):void{
		this.save('navigation',value);
	}

	loadNavigation<T>(fallback:T):T{
		return this.load('navigation',fallback);
	}

	saveTheme<T>(value:T):void{
		this.save('theme',value);
	}

	loadTheme<T>(fallback:T):T{
		return this.load('theme',fallback);
	}

	saveLayout<T>(value:T):void{
		this.save('layout',value);
	}

	loadLayout<T>(fallback:T):T{
		return this.load('layout',fallback);
	}
}
