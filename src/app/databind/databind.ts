import { Component } from '@angular/core';

@Component({
  selector: 'app-databind',
  standalone: false,
  templateUrl: './databind.html',
  styleUrls: ['./databind.css']
})
// export class Databind {
//   name = "Thanesh";

//   abc() {
//     console.log("HI you clicked");
//   }

//   xyz(uname: string) {
//     console.log("Hi my name is: " + uname);
//     this.name = uname;
//   }
// }

export class Databind {
company="EY"
  abc() {
    console.log("HI abc function");
  }
name="";
  xyz(uname: string) {
    console.log("Hi my name is: " + uname);
    this.name = uname;
  }



total=0;
emi=0;
cal(p:any,r:any,t:any){
  console.log(p+": "+r+" :"+t)
  this.total=(p*t*r)/100;
  this.emi=this.total/t
}

interest=0;
loanType(value:any){
  console.log(value);

  if(value=="car") this.interest=8;
  else if(value=="edu") this.interest=10;
  else if(value=="per") this.interest=14;
  else if(value=="home") this.interest=11;
  
}
}