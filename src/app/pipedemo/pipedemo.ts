import { Component } from '@angular/core';

@Component({
  selector: 'app-pipedemo',
  standalone: false,
  templateUrl: './pipedemo.html',
  styleUrl: './pipedemo.css',
})

export class Pipedemo {
  name="Aarush is an employee";
  amount=123456789;
  date=new Date();
  obj={id:100,'Name':'Aarush'}
}
