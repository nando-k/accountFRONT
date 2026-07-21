import { Component, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';

import { CommonModule } from '@angular/common';

import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
	selector: 'app-login',
	imports: [
		ReactiveFormsModule,
		CommonModule
	],
	templateUrl: './login.html',
	styleUrl: './login.css',
})

export class Login {
	loading = false;
	error = '';

	form!: FormGroup;

	constructor(
		private fb: FormBuilder,
		private router: Router,
		private cdr: ChangeDetectorRef,
	) {
		this.form = this.fb.group({
			nick: ['', Validators.required],
			pswd: ['', Validators.required],
		});
	}

	login() {
		this.router.navigate(['/info']);
	}
}
