import { Routes } from '@angular/router';

export const DASHBOARD_ROUTES: Routes = [
	{
		path:'inicio',
		loadComponent: () => import('../../layout/host/host').then((m) => m.Host),
		children :[
			{
				path: 'informacion',
				loadComponent: () => import('../../pages/principal/principal').then((m) => m.Principal),
			}
		]
	}
];
