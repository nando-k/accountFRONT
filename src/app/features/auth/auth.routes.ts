import { Routes } from '@angular/router';

export const AUTH_ROUTES: Routes = [
	{
		path:'identificate',
		loadComponent: () => import('../../layout/auth/login/login').then((m) => m.Login),
	}
];
