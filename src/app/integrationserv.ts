import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class integrationserv {
    private baseUrl = 'http://localhost:8888'; // Spring Boot URL

    constructor(private http: HttpClient) {}

    getAllEmployees(): Observable<any> {
        return this.http.get(`${this.baseUrl}/getAllEmployee`);
    }
     getEmployeeById(uid:number): Observable<any> {
        return this.http.get(`${this.baseUrl}/getAllEmployeeById/${uid}`);
    }
    addEmployee(emp: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/addEmployee`, emp);
  }
}
