import { computed, effect, Injectable, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { StorageService } from './storage';

export interface NavigationItem {
	id: string;
	title: string;
	route?: string;
	icon?: string;
	badge?: string;
	badgeColor?: string;
	active?: boolean;
	expanded?: boolean;
	hidden?: boolean;
	disabled?: boolean;
	children?: NavigationItem[];
	parent?: NavigationItem | null;
	data?: unknown;
}

@Injectable({
	providedIn: 'root'
})
export class NavigationService {
	private readonly router = inject(Router);
	private readonly storage = inject(StorageService);
	private readonly menuSignal = signal<NavigationItem[]>(this.storage.loadNavigation([]));
	readonly menu = this.menuSignal.asReadonly();
	readonly active = computed(() => this.findActive(this.menu()));
	readonly breadcrumbs = computed(() => this.buildBreadcrumbs(this.menu()));

	constructor() {
		effect(() => {
			this.storage.saveNavigation(this.menu());
		});
		this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => {
			this.refresh();
		});
	}

	setMenu(menu: NavigationItem[]): void {
		this.menuSignal.set(this.prepare(structuredClone(menu)));
		this.refresh();
	}

	items(): NavigationItem[] {
		return this.menu();
	}

	refresh(): void {
		this.menuSignal.update(menu => {
			const clone = structuredClone(menu);
			this.markActive(clone, this.router.url);
			return clone;
		});
	}

	toggle(id: string): void {
		this.menuSignal.update(menu => {
			const clone = structuredClone(menu);
			this.walk(clone, item => {
				if (item.id === id) {
					item.expanded = !item.expanded;
				}
			});
			return clone;
		});
	}

	expand(id: string): void {
		this.menuSignal.update(menu => {
			const clone = structuredClone(menu);
			this.walk(clone, item => {
				if (item.id === id) {
					item.expanded = true;
				}
			});
			return clone;
		});
	}

	collapse(id: string): void {
		this.menuSignal.update(menu => {
			const clone = structuredClone(menu);
			this.walk(clone, item => {
				if (item.id === id) {
					item.expanded = false;
				}
			});
			return clone;
		});
	}

	collapseAll(): void {
		this.menuSignal.update(menu => {
			const clone = structuredClone(menu);
			this.walk(clone, item => item.expanded = false);
			return clone;
		});
	}

	expandAll(): void {
		this.menuSignal.update(menu => {
			const clone = structuredClone(menu);
			this.walk(clone, item => {
				if (item.children?.length) {
					item.expanded = true;
				}
			});
			return clone;
		});
	}

	activate(item: NavigationItem): void {
		this.menuSignal.update(menu => {
			const clone = structuredClone(menu);
			this.walk(clone, node => {
				node.active = node.id === item.id;
			});
			this.markParents(clone, item.id);
			return clone;
		});
	}

	find(id: string): NavigationItem | null {
		let found: NavigationItem | null = null;
		this.walk(this.menu(), item => {
			if (item.id === id) {
				found = item;
			}
		});
		return found;
	}

	private prepare(items: NavigationItem[], parent: NavigationItem | null = null): NavigationItem[] {
		for (const item of items) {
			item.parent = parent;
			if (item.children?.length) {
				this.prepare(item.children, item);
			}
		}
		return items;
	}

	private markActive(items: NavigationItem[], url: string): boolean {
		let found = false;
		for (const item of items) {
			item.active = false;
			if (item.route === url) {
				item.active = true;
				found = true;
			}
			if (item.children?.length) {
				const child = this.markActive(item.children, url);
				item.expanded = child || item.expanded;
				item.active ||= child;
				found ||= child;
			}
		}
		return found;
	}

	private markParents(items: NavigationItem[], id: string): boolean {
		let found = false;
		for (const item of items) {
			if (item.id === id) {
				found = true;
			}
			if (item.children?.length) {
				const child = this.markParents(item.children, id);
				item.expanded = child;
				item.active ||= child;
				found ||= child;
			}
		}
		return found;
	}

	private findActive(items: NavigationItem[]): NavigationItem | null {
		for (const item of items) {
			if (item.active) {
				return item;
			}
			if (item.children?.length) {
				const active = this.findActive(item.children);
				if (active) {
					return active;
				}
			}
		}
		return null;
	}

	private buildBreadcrumbs(items: NavigationItem[]): NavigationItem[] {
		const result: NavigationItem[] = [];
		this.buildPath(items, result);
		return result;
	}

	private buildPath(items: NavigationItem[], path: NavigationItem[]): boolean {
		for (const item of items) {
			path.push(item);
			if (item.active) {
				return true;
			}
			if (item.children?.length && this.buildPath(item.children, path)) {
				return true;
			}
			path.pop();
		}
		return false;
	}

	private walk(items: NavigationItem[], callback: (item: NavigationItem) => void): void {
		for (const item of items) {
			callback(item);
			if (item.children?.length) {
				this.walk(item.children, callback);
			}
		}
	}
}
