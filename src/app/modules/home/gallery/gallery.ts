import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss'
})
export class GalleryComponent {

  images = [
    'assets/gallery/gallery1.jpg',
    'assets/gallery/gallery2.jpg',
    'assets/gallery/gallery3.jpg',
    'assets/gallery/gallery4.jpg',
    'assets/gallery/gallery5.jpg',
    'assets/gallery/gallery6.jpg'
  ];

}