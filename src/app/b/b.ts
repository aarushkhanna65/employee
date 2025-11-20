import { Component } from '@angular/core';
import { mycommonserv } from '../mycommonserv';

@Component({
  selector: 'app-b',
  standalone: false,
  templateUrl: './b.html',
  styleUrl: './b.css',
})
export class B {
constructor(private cd:mycommonserv){

}
bcomp(){
  this.cd.commondata();
}
}
