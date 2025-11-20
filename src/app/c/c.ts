import { Component } from '@angular/core';
import { mycommonserv } from '../mycommonserv';

@Component({
  selector: 'app-c',
  standalone: false,
  templateUrl: './c.html',
  styleUrl: './c.css',
})
export class c {
constructor(private cd:mycommonserv){

}
ccomp(){
  this.cd.commondata();
}
}
