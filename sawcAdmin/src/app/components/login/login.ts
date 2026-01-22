import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCard, MatCardTitle } from '@angular/material/card';
import { MatCardModule } from '@angular/material/card';
import { AuthService } from '../../services/auth-service';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [FormsModule,ReactiveFormsModule,CommonModule,MatFormFieldModule,
    MatInputModule,MatCard,MatCardTitle,MatCardModule,
    MatButtonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {
inValidCredentials = false;

  constructor(private router: Router, 
    private databaseService: AuthService
  ) {}

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required]),
  });

  getFormControl(name: string) {
    return this.loginForm.get(name);
  }

  isFormControlError(name: string) {
    return this.loginForm.get(name)?.invalid && this.loginForm.get(name)?.dirty;
  }

  isEmailValid(name: string) {
    return this.loginForm.get(name)?.invalid && this.loginForm.get(name)?.touched;
  }

  isRequired(name: string) {
    return (
      this.loginForm.get(name)?.touched &&
      this.loginForm.get(name)?.errors?.['required']
    );
  }

  submitForm() {
    // console.log('Login button clicked! ✅');
    // console.log('Form Data:', this.loginForm.value);

    if (this.loginForm.invalid) {
      this.inValidCredentials = true;
      return;
    }

    this.databaseService.loginUser(this.loginForm.value).subscribe({
      next: (res: any) => {
        // console.log('✅ Login successful:', res);
        alert('Login successful!');
        this.inValidCredentials = false;


        // Save the JWT token to local storage
        if (res.token) {
          localStorage.setItem('token', res.token);
        }
        
        
        this.router.navigate(['/admin/dashboard']);
      },
      error: (err: any) => {
        // console.error('❌ Login error:', err);
        alert(err.error?.message || 'Login failed!');
        this.inValidCredentials = true;
      },
    });
  }

 
}
