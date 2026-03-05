import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  teamMembers = [
    { name: 'Kaushal Lahamge', role: 'Strategy and Operation Executive' ,image:'assets/Kaustubh.jpeg'},
     { name: 'Dipa Shivale', role: 'Head of Training' },
    { name: 'Purva Patil', role: 'Placement Head' ,image:'assets/Purva.jpeg' },
    { name: 'Kaustubh Khairnar', role: 'Trainer' }
  ];
}
