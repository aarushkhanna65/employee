import { Component } from '@angular/core';

@Component({
  selector: 'app-directives',
  standalone: false,
  templateUrl: './directives.html',
  styleUrl: './directives.css',
})
export class Directives {
    abc = true;

    emp = ["Arun", "Bindu", "Sindu", "Chandu"];
    // employees() {
    //     for (let i = 0; i < this.emp.length; i++) {
    //         console.log(this.emp[i]);
    //     }
    // }

    fruits = ["Apple", "Banana", "Cheery"];

    addFruit(fruit: any) {
        console.log(fruit);
        this.fruits.push(fruit);
    }

    selectedColor = '';
}