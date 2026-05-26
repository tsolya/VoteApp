import { Component } from '@angular/core';
import { RouterLink, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-new-voting',
  standalone: true,
  imports: [RouterLink, RouterModule,RouterOutlet],
  templateUrl: './new-voting.component.html',
  styleUrl: './new-voting.component.scss'
})
export class NewVotingComponent {

}
