import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:8000/api/';

  constructor(private http: HttpClient) { }

  // getItems(page: number = 1): Observable<any> {
  //   return this.http.get(`${this.baseUrl}items/?page=${page}`).pipe(catchError(this.handleError));
  // }

getItems(pageOrUrl?: number | string): Observable<any> {
  let url: string;

  if (!pageOrUrl || typeof pageOrUrl === 'number') {
    // page number or default
    const page = pageOrUrl ?? 1;
    url = `${this.baseUrl}items/?page=${page}`;
  } else {
    const query = pageOrUrl.split('/api/items/')[1]; // "?page=2"
    url = `${this.baseUrl}items/${query ?? ''}`;
  }

  return this.http.get(url).pipe(catchError(this.handleError));
}




  getItem(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}items/${id}/`).pipe(catchError(this.handleError));
  }

  addItem(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}items/`, data).pipe(catchError(this.handleError));
  }

  updateItem(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}items/${id}/`, data).pipe(catchError(this.handleError));
  }

  deleteItem(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}items/${id}/`).pipe(catchError(this.handleError));
  }

  getEventTypes(): Observable<any> {
    return this.http.get(`${this.baseUrl}event-types/`).pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An unknown error occurred!';
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      errorMessage = error.error ? JSON.stringify(error.error) : `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    return throwError(() => new Error(errorMessage));
  }
}