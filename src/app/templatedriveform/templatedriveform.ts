import { Component } from '@angular/core';

@Component({
  selector: 'app-templatedriveform',
  standalone: false,
  templateUrl: './templatedriveform.html',
  styleUrl: './templatedriveform.css',
})
export class Templatedriveform {
 myInfo(userForm:any){
      console.log(userForm)
  }
}
