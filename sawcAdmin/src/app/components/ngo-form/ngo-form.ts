import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { ActivatedRoute, Router } from '@angular/router';
import { NgoService } from '../../services/ngoService';
import { N } from '@angular/cdk/keycodes';
@Component({
  selector: 'app-ngo-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatButtonModule,
    MatDividerModule,
  ],
  templateUrl: './ngo-form.html',
  styleUrls: ['./ngo-form.scss'],
})
export class NgoForm implements OnInit{
constructor(private router:Router,private route:ActivatedRoute,
  private database: NgoService,private cdr: ChangeDetectorRef

) {}

 isEditMode = false;
  ngoId: string | null = null;

  headerTitle = 'Register Your Animal Care NGO';
  submitButtonText = 'Submit Registration Request';
categories = [
    'Rescue','Shelter','Adoption','Medical Care','Awareness & Education',
    'Feeding','Emergency Response','Other'
  ];

  activities = [
    'Shelter','Pet Adoption','Animal Ambulance','Animal Control Agency',
    'Sanctuary','No-kill Shelter','Newsletter','Humane Education',
    'Animal Law Service','Wildlife Rehabilitation','Foster Homes',
    'Spay / Neuter Program','Law Enforcement','Disaster Relief'
  ];
  ngoFormGroup = new FormGroup({
    title: new FormControl(''),
    firstName: new FormControl('', Validators.required),
    lastName: new FormControl('', Validators.required),
    position: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),

    // NGO Info
    ngoName: new FormControl('', Validators.required),
    ngoEmail: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', Validators.required),
    country: new FormControl('', Validators.required),
    state: new FormControl('', Validators.required),
    city: new FormControl('', Validators.required),
    postalAddress: new FormControl(''),
    street: new FormControl(''),
    address: new FormControl('', Validators.required),
    zip: new FormControl(''),
    website: new FormControl(''),

    // Categories & Activities
    categories: new FormArray(this.categories.map(() => new FormControl(false))),
    activities: new FormArray(this.activities.map(() => new FormControl(false))),
    activityDetails: new FormControl(''),
    geographicArea: new FormControl(''),
    memberCount: new FormControl(''),
    staffCount: new FormControl(''),

    // Social
    facebook: new FormControl(''),
    twitter: new FormControl(''),
    youtube: new FormControl(''),
    myspace: new FormControl(''),
    flickr: new FormControl(''),
    instagram: new FormControl(''),
    comments: new FormControl(''),

    // Login
    password: new FormControl('', Validators.required),
    confirmPassword: new FormControl('', Validators.required),
  
  });
logoFile: File | null = null;
bannerFile: File | null = null;
imageFiles: File[] = [];

  ngOnInit() {
    this.ngoId = this.route.snapshot.paramMap.get('id');

    if (this.ngoId) {
      this.isEditMode = true;
      this.headerTitle = 'Edit NGO Details';
      this.submitButtonText = 'Update NGO Details';
      this.loadNgoDetails(this.ngoId);
    }
  }

  // ---------- HELPERS ----------
  getFormControl(name: string) {
    return this.ngoFormGroup.get(name);
  }

  isFormControlError(name: string) {
    return (
      this.getFormControl(name)?.errors?.['required'] &&
      this.getFormControl(name)?.dirty
    );
  }

  isEmailError(name: string) {
    return (
      this.getFormControl(name)?.errors?.['email'] &&
      this.getFormControl(name)?.touched
    );
  }

  checkPassword() {
    return (
      this.getFormControl('password')?.value !==
      this.getFormControl('confirmPassword')?.value &&
      this.getFormControl('password')?.dirty &&
      this.getFormControl('confirmPassword')?.dirty &&
      this.getFormControl('password')?.touched &&
      this.getFormControl('confirmPassword')?.touched
    );
  }

  // ---------- LOAD NGO ----------
loadNgoDetails(id: string) {
  this.database.getNgoById(id).subscribe({
    next: (ngo: any) => {
      // console.log("load for edit: ",ngo);
      const { logo, banner, images, categories, activities, ...safeNgo } = ngo;
      this.ngoFormGroup.patchValue(safeNgo);
      this.logoFile=ngo.logo;
      this.bannerFile=ngo.banner;
      this.imageFiles=ngo.images;
      // console.log(this.logoFile, this.bannerFile, this.imageFiles)

      // --- CATEGORIES SYNC ---
const catArray = this.ngoFormGroup.get('categories') as FormArray;

let savedCatsRaw = categories;

if (typeof savedCatsRaw === 'string') {
  try {
    let parsed = JSON.parse(savedCatsRaw);
    if (typeof parsed === 'string') {
      parsed = JSON.parse(parsed);
    }
    savedCatsRaw = parsed;
  } catch (e) {
    savedCatsRaw = savedCatsRaw.split(',').map((s:any) => s.replace(/[\[\]"]/g, '').trim());
  }
}
const cleanSavedCats = (Array.isArray(savedCatsRaw) ? savedCatsRaw : [])
  .map(c => String(c).replace(/[\[\]"]/g, '').trim().toLowerCase());

// console.log('Final Cleaned Array for Match:', cleanSavedCats);

this.categories.forEach((catName, index) => {
  const isMatched = cleanSavedCats.includes(catName.trim().toLowerCase());
  if (catArray.at(index)) {
    catArray.at(index).setValue(isMatched);
  }
});
      // --- ACTIVITIES SYNC ---
const actArray = this.ngoFormGroup.get('activities') as FormArray;

let savedActsRaw = activities;

if (typeof savedActsRaw === 'string') {
  try {
    let parsed = JSON.parse(savedActsRaw);
    if (typeof parsed === 'string') parsed = JSON.parse(parsed);
    savedActsRaw = parsed;
  } catch (e) {
    savedActsRaw = savedActsRaw.split(',').map((s:any) => s.replace(/[\[\]"]/g, '').trim());
  }
}

const cleanSavedActs = (Array.isArray(savedActsRaw) ? savedActsRaw : [])
  .map(a => String(a).replace(/[\[\]"]/g, '').trim().toLowerCase());

// console.log('Final Cleaned Activities:', cleanSavedActs);

this.activities.forEach((actName, index) => {
  const isMatched = cleanSavedActs.includes(actName.trim().toLowerCase());
  
  if (actArray.at(index)) {
    actArray.at(index).setValue(isMatched);
  }
});
this.cdr.detectChanges();
      this.cdr.detectChanges();
      this.ngoFormGroup.get('password')?.setValidators([]);
      this.ngoFormGroup.get('confirmPassword')?.setValidators([]);
      this.ngoFormGroup.get('password')?.updateValueAndValidity();
      this.ngoFormGroup.get('confirmPassword')?.updateValueAndValidity();
    }
  });
}
onFileChange(event: any, controlName: string) {
  if (!event.target.files?.length) return;

  if (controlName === 'logo') {
    this.logoFile = event.target.files[0]; 
  }

  if (controlName === 'banner') {
    this.bannerFile = event.target.files[0]; 
  }

  if (controlName === 'images') {
    this.imageFiles = Array.from(event.target.files); 
  }
}


submitNgoForm() {
  const formData = new FormData();
  const value = this.ngoFormGroup.getRawValue(); 

  Object.keys(value).forEach(key => {
    const excluded = ['logo', 'banner', 'images', 'categories', 'activities', 'confirmPassword'];
    if (!excluded.includes(key)) {
      formData.append(key, (value as any)[key] ?? '');
    }
  });

  const selectedCategories = (value.categories as boolean[])
    .map((checked: boolean, i: number) => checked ? this.categories[i] : null)
    .filter((v: any) => v !== null);

  const selectedActivities = (value.activities as boolean[])
    .map((checked: boolean, i: number) => checked ? this.activities[i] : null)
    .filter((v: any) => v !== null);

  formData.append('categories', JSON.stringify(selectedCategories));
  formData.append('activities', JSON.stringify(selectedActivities));
console.log(value)

  if (this.logoFile) formData.append('logo', this.logoFile);
  if (this.bannerFile) formData.append('banner', this.bannerFile);
  this.imageFiles.forEach(file => formData.append('images', file));


  const request = (this.isEditMode && this.ngoId) 
    ? this.database.updateNgo(this.ngoId, formData)
    : this.database.registerNgo(formData);

  request.subscribe({
    next: (res:any) => {
      console.log(res)
      alert(res.message);
      this.router.navigate(['/admin/list/ngos']);
    },
    error: (err:any) => {
      //  console.error(err)
      alert(err)
    }
    
  });
}
}
