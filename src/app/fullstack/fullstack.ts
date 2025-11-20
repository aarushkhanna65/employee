import { Component, OnInit } from '@angular/core';
import { integrationserv } from '../integrationserv';

@Component({
  selector: 'app-fullstack',
  standalone: false,
  templateUrl: './fullstack.html',
  styleUrl: './fullstack.css',
})
export class Fullstack implements OnInit {
  
  singleEmployee: any;
  searchId: any;

  newEmp: any = {
    id: '',
    name: '',
    age: '',
    salary: '',
    desig: ''
  };

  constructor(private service: integrationserv) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  employees: any[] = [];

  loadEmployees() {
    this.service.getAllEmployees().subscribe(
      res => { this.employees = res; },
      error => { console.log("Some error " + error); }
    );
  }

  loadEmployeeById() {
    this.service.getEmployeeById(this.searchId).subscribe(
      res => { this.singleEmployee = res; },
      err => { console.log("Some error " + err); }
    );
  }

  addEmployee() {
    this.service.addEmployee(this.newEmp).subscribe(
      (      res: any) => {
        console.log(res);
        this.loadEmployees();  // refresh list
        this.newEmp = { id: '',name: '', age: '', salary: '', desig: '' }; // clear form
      },
      (      err: string) => {
        console.log("Some error " + err);
      }
    );
  }
}
