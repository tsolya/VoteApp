import { Component } from '@angular/core';
import { RouterLink, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-votings',
  standalone: true,
  imports: [RouterLink,RouterModule,RouterOutlet],
  templateUrl: './votings.component.html',
  styleUrl: './votings.component.scss'
})
export class VotingsComponent {

}
