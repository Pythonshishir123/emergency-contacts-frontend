import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../api.service';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './list.html',
  styleUrls: ['./list.css']
})
export class ListComponent implements OnInit {
  items: any[] = [];
  filteredItems: any[] = [];
  searchTerm: string = '';

  nextUrl: string | null = null;
  prevUrl: string | null = null;

  constructor(
    private api: ApiService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadData();

    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd && event.urlAfterRedirects.includes('/list')) {
        this.loadData();
      }
    });
  }

  loadData(urlOrPage?: string | number) {
    if (urlOrPage === null) return; // ✅ Don't call API if null

    this.api.getItems(urlOrPage).subscribe({
      next: (res: any) => {
        this.items = res.results;
        this.filteredItems = [...this.items];

        this.nextUrl = res.next;
        this.prevUrl = res.previous;

        this.cdr.detectChanges();
      },
      error: (err) => alert(err.message || 'Error loading data')
    });
  }

  goNext() {
    if (this.nextUrl) this.loadData(this.nextUrl);
  }

  goPrevious() {
    if (this.prevUrl) this.loadData(this.prevUrl);
  }

  applyFilter() {
    this.filteredItems = this.items.filter(item =>
      Object.values(item).some(val =>
        String(val).toLowerCase().includes(this.searchTerm.toLowerCase())
      )
    );
  }



  getEventTypeNames(item: any): string {
    if (!item.event_types || item.event_types.length === 0) return '';
    // join string array directly
    return item.event_types.join(', ');
  }

  edit(id: number) {
    this.router.navigate(['/edit', id]);
  }

  delete(id: number) {
    if (confirm('Are you sure?')) {
      this.api.deleteItem(id).subscribe({
        next: () => {
          alert('Deleted successfully');
          this.loadData();
        },
        error: (err) => alert(err.message || 'Error deleting')
      });
    }
  }

  addNew() {
    this.router.navigate(['/add']);
  }
}
