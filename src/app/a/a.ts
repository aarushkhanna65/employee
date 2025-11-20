import { Component } from '@angular/core';
import { mycommonserv } from '../mycommonserv';

@Component({
  selector: 'app-a',
  standalone: false,
  templateUrl: './a.html',
  styleUrl: './a.css',
})
export class A {
constructor(private cd:mycommonserv){

}
acomp(){
  this.cd.commondata();
}
}
