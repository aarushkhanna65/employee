import { NgModule, signal } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { Directives } from './directives/directives';
import { Databind } from './databind/databind';
import { Home } from './home/home';
import { Pipedemo } from './pipedemo/pipedemo';
import { Formsdemo } from './formsdemo/formsdemo';
import { Servicesdemo } from './servicesdemo/servicesdemo';
import { Fullstack } from './fullstack/fullstack';
// import { Fullstack } from './fullstack/fullstack';

const routes: Routes = [
  {
    path:'login',
    component:Login
  },
  {
    path:'signup',
    component:Signup
  },
  {path:'home', 
    component:Home
  },

  {path:'directives', 
    component:Directives
  },

    {
  path:'databind', 
    component:Databind
  },

   {
  path:'pipedemo', 
    component:Pipedemo
  },
  {
    path:'formsdemo', 
    component:Formsdemo
  },
   {
    path:'servicesdemo', 
    component:Servicesdemo
  },
  {
    path:'fullstack', 
    component: Fullstack
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
