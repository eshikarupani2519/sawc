import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatCardModule } from '@angular/material/card';
import { ActivatedRoute, Router } from '@angular/router';
import { VolunteerServices } from '../../services/volunteerServices';
@Component({
  selector: 'app-volunteer-form',
  imports: [CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatButtonModule,
    MatDividerModule,
    MatCardModule],
  templateUrl: './volunteer-form.html',
  styleUrl: './volunteer-form.scss',
})
export class VolunteerForm {
  isEditMode = false;
  volunteerId: string | null = null;
roles = ['Feeder', 'Rescuer'];
  titles = ['Mr', 'Ms'];

  volunteerForm: FormGroup;

  headerTitle = 'Volunteer – Feeders & Rescuers Registration';
  submitButtonText = 'Submit Registration';

  constructor(private fb: FormBuilder, private router: Router, private route: ActivatedRoute,private database:VolunteerServices) {
    this.volunteerForm = this.fb.group({
      role: ['Feeder', Validators.required],
      title: ['', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['',Validators.required],
      postalCode: [''],
      country: ['', Validators.required],
      state: ['', Validators.required],
      city: ['', Validators.required],
      address: [''],
      skills: [''],
      availability: [''],
      workAreas: [''],
      website: [''],
      facebook: [''],
      instagram: [''],
      avatar: [null],
      gallery: [null],
      linkedGroup: [false],
      password: ['',Validators.required],
      confirmPassword: ['',Validators.required]
    });
  }

  ngOnInit(){
    this.volunteerId = this.route.snapshot.paramMap.get('id');

    if (this.volunteerId) {
      this.isEditMode = true;
      this.headerTitle = 'Edit Volunteer Details';
      this.submitButtonText = 'Update Volunteer Details';
      this.loadVolunteerDetails(this.volunteerId);
    }
  }
  loadVolunteerDetails(id: string) {

    this.database.getVolunteerById(id).subscribe({
      next: (volunteer:any) => {
        console.log(volunteer);
        this.volunteerForm.patchValue(volunteer);
        this.avatarFile=this.volunteerForm.get('avatar')?.value;
        this.galleryFiles=this.volunteerForm.get('gallery')?.value;
        // Password not required in edit
        this.volunteerForm.get('password')?.clearValidators();
        this.volunteerForm.get('confirmPassword')?.clearValidators();
        this.volunteerForm.get('password')?.updateValueAndValidity();
        this.volunteerForm.get('confirmPassword')?.updateValueAndValidity();
      },
      error: () => alert('Failed to load volunteer data'),
    });
  }
  getControl(name: string) {
    return this.volunteerForm.get(name);
  }

  isRequiredError(name: string) {
    const control = this.getControl(name);
    return control?.hasError('required') && control.touched;
  }

  isEmailError(name: string) {
    const control = this.getControl(name);
    return control?.hasError('email') && control.touched;
  }

  checkPasswordMismatch() {
    const pw = this.getControl('password')?.value;
    const cpw = this.getControl('confirmPassword')?.value;
    return pw && cpw && pw !== cpw && this.getControl('password')?.touched && this.getControl('confirmPassword')?.touched;
  }

  avatarFile: File | null = null;
galleryFiles: File[] = [];

onFileChange(event: any, controlName: string) {
  if (!event.target.files?.length) return;

  if (controlName === 'avatar') {
    this.avatarFile = event.target.files[0]; 
  }

  if (controlName === 'gallery') {
    this.galleryFiles = Array.from(event.target.files); 
  }
}

  submitForm() {
  this.volunteerForm.markAllAsTouched();
  if (this.volunteerForm.invalid || this.checkPasswordMismatch()) {
    alert('Please fix errors before submitting');
    return;
  }

  const formData = new FormData();

  // TEXT FIELDS
  Object.keys(this.volunteerForm.value).forEach(key => {
    if (key !== 'avatar' && key !== 'gallery') {
      formData.append(key, this.volunteerForm.value[key] ?? '');
    }
  });

  // AVATAR
  if (this.avatarFile) {
    formData.append('avatar', this.avatarFile);
  }

  // GALLERY
  if (this.galleryFiles.length) {
    this.galleryFiles.forEach(file => {
      formData.append('gallery', file);
    });
  }

  if (this.isEditMode && this.volunteerId) {
    this.database.updateVolunteer(this.volunteerId, formData).subscribe({
      next: () => {
        alert('Volunteer updated successfully');
        this.router.navigate(['/admin/list/volunteers']);
      },
      error: () => alert('Update failed'),
    });
  } else {
    this.database.registerVolunteer(formData).subscribe({
      next: () => {
        console.log(formData);
        alert('Volunteer registered successfully');
        this.volunteerForm.reset();
      },
      error: () => alert('Registration failed'),
    });
  }
}

}
