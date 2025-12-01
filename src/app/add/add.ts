// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule, ReactiveFormsModule } from '@angular/forms';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { ApiService } from '../api.service'
// import { Router } from '@angular/router';

// @Component({
//   selector: 'app-add',
//   standalone: true,
//   imports: [CommonModule, FormsModule, ReactiveFormsModule],
//   templateUrl: './add.html',
//   styleUrls: ['./add.css']
// })
// export class AddComponent implements OnInit {
//   form!: FormGroup;
//   eventTypes: string[] = [];
//   selectedEventTypes: string[] = [];
//   selectedNotificationGroups: string = '';

//   constructor(private fb: FormBuilder, private api: ApiService, public router: Router) {}

//   ngOnInit() {
//     this.form = this.fb.group({
//       first_name: ['', Validators.required],
//       last_name: ['', Validators.required],
//       email: ['', [Validators.required, Validators.email]],
//       country_code: ['+91', Validators.required],
//       mobile_number: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
//       event_notification: ['all', Validators.required],
//       is_active: [true]
//     });

//     this.api.getEventTypes().subscribe((res: any) => this.eventTypes = res.map((t: any) => t.name));
//   }

//   toggleEventType(type: string, checked: boolean) {
//     if (checked) {
//       this.selectedEventTypes.push(type);
//     } else {
//       this.selectedEventTypes = this.selectedEventTypes.filter(t => t !== type);
//     }
//   }

//   onSubmit() {
//     if (this.form.invalid) return;
//     const data = {
//       ...this.form.value,
//       event_types: this.selectedEventTypes,
//       notification_groups: this.form.value.event_notification === 'groups' ? this.selectedNotificationGroups.split(',').map(g => g.trim()).filter(g => g) : []
//     };
//     this.api.addItem(data).subscribe({
//       next: () => {
//         alert('Added successfully');
//         this.router.navigate(['/list']);
//       },
//       error: (err) => alert(err.message || 'Error adding')
//     });
//   }
// }



import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../api.service'
import { Router } from '@angular/router';

@Component({
  selector: 'app-add',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './add.html',
  styleUrls: ['./add.css']
})
export class AddComponent implements OnInit {
  form!: FormGroup;
  eventTypes: string[] = [];
  selectedEventTypes: string[] = [];
  selectedNotificationGroups: string = '';

  constructor(private fb: FormBuilder, private api: ApiService, public router: Router) {}

  ngOnInit() {
    this.form = this.fb.group({
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      country_code: ['+91', Validators.required],
      mobile_number: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      event_notification: ['all', Validators.required],
      is_active: [true]
    });

    // Load event types from API
    this.api.getEventTypes().subscribe((res: any) => {
      this.eventTypes = res.map((t: any) => t.name);
    });
  }

  toggleEventType(type: string, checked: boolean) {
    if (checked) {
      if (!this.selectedEventTypes.includes(type)) this.selectedEventTypes.push(type);
    } else {
      this.selectedEventTypes = this.selectedEventTypes.filter(t => t !== type);
    }
  }

  onSubmit() {
    if (this.form.invalid) return;

    const data = {
      ...this.form.value,
      event_types: this.selectedEventTypes,
      notification_groups: this.form.value.event_notification === 'groups'
        ? this.selectedNotificationGroups.split(',').map(g => g.trim()).filter(g => g)
        : []
    };

    this.api.addItem(data).subscribe({
      next: () => {
        alert('Added successfully');
        this.router.navigate(['/list']);
      },
      error: (err) => alert(err.message || 'Error adding')
    });
  }
}
