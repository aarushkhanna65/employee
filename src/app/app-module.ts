import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { Directives } from './directives/directives';
import { Databind } from './databind/databind';
import { Signup } from './signup/signup';
import { Login } from './login/login';
import { Components } from './components/components';
import { Pipedemo } from './pipedemo/pipedemo';
import { SqrPipe } from './sqr-pipe';
import { CubePipe } from './cube-pipe';
import { Templatedriveform } from './templatedriveform/templatedriveform';
// import { Reactivedriveform } from './reactivedriveform/reactivedriveform';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Formsdemo } from './formsdemo/formsdemo';
import { ReactivedriveformComponent } from './reactivedriveform/reactivedriveform';
import { Servicesdemo } from './servicesdemo/servicesdemo';
import { A } from './a/a';
import { B } from './b/b';
import { c } from './c/c';
import { HttpClientModule } from '@angular/common/http';
import { Fullstack } from './fullstack/fullstack';
// import { Fullstack } from './fullstack/fullstack';



@NgModule({
  declarations: [
    App,
    Home,
    Directives,
    Databind,
    Signup,
    Login,
    Components,
    Pipedemo,
    SqrPipe,
    CubePipe,
    Templatedriveform,
    Formsdemo,
    ReactivedriveformComponent,
    Servicesdemo,
    A,
    B,
    c,
    Fullstack,
    // Fullstack
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection()
  ],
  bootstrap: [App]
})
export class AppModule { }
