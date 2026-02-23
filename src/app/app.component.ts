import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'AngularnoStand';
  products:any[] = [
    {id :1 , name : "iphone 15" , price : 2000 , quatity : 5},
    {id :2 , name : "iphone 16" , price : 3000 , quatity : 0},
    {id :3 , name : "iphone 17" , price : 4000 , quatity : 1}

  ]
}
