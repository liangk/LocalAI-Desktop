import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MaterialModule } from '../../material.module';

@Component({
  selector: 'side-nav',
  standalone: true,
  imports: [RouterLink, MaterialModule],
  styleUrl: './side-nav.scss',
  templateUrl: './side-nav.html'
})
export class SideNav {
}
