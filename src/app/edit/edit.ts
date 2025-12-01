import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../api.service'
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './edit.html',
  styleUrls: ['./edit.css']
})
export class EditComponent implements OnInit {
  form!: FormGroup;
  eventTypes: string[] = [];
  selectedEventTypes: string[] = [];
  selectedNotificationGroups: string = '';
  id!: number;

  constructor(private fb: FormBuilder, private api: ApiService, private route: ActivatedRoute, public router: Router) {}

  ngOnInit() {
    this.id = +this.route.snapshot.paramMap.get('id')!;
    this.form = this.fb.group({
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      country_code: ['+1', Validators.required],
      mobile_number: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      event_notification: ['all', Validators.required],
      is_active: [true]
    });

    this.api.getEventTypes().subscribe((res: any) => this.eventTypes = res.map((t: any) => t.name));

    this.api.getItem(this.id).subscribe(res => {
      this.form.patchValue(res);
      this.selectedEventTypes = res.event_types || [];
      this.selectedNotificationGroups = res.notification_groups ? res.notification_groups.join(', ') : '';
    });
  }

  toggleEventType(type: string, checked: boolean) {
    if (checked) {
      this.selectedEventTypes.push(type);
    } else {
      this.selectedEventTypes = this.selectedEventTypes.filter(t => t !== type);
    }
  }

  onSubmit() {
    if (this.form.invalid) return;
    const data = {
      ...this.form.value,
      event_types: this.selectedEventTypes,
      notification_groups: this.form.value.event_notification === 'groups' ? this.selectedNotificationGroups.split(',').map(g => g.trim()).filter(g => g) : []
    };
    this.api.updateItem(this.id, data).subscribe({
      next: () => {
        alert('Updated successfully');
        this.router.navigate(['/list']);
      },
      error: (err) => alert(err.message || 'Error updating')
    });
  }
}