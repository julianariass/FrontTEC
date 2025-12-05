import { Routes } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { LoginComponent } from './components/login/login.component';
import { HomeComponent } from './components/home/home.component'; // ✅ importa tu home
import { RegisterComponent } from './components/register/register.component';
import { ListWorksComponent } from './components/list-works/list-works.component';


export const routes: Routes = [
  { path: '', component: HomeComponent },         
  { path: 'login', component: LoginComponent },   
  { path: 'header', component: HeaderComponent }, 
  { path: 'register', component: RegisterComponent },
  {path: 'list-works', component: ListWorksComponent}, 
  {path: 'home', component: HomeComponent}, 
  { path: '**', redirectTo: '' }                  
];
