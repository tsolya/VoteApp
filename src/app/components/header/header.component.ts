import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { VotingsComponent } from '../votings/votings.component';
import { NewVotingComponent } from '../new-voting/new-voting.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule,RouterOutlet,VotingsComponent,NewVotingComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {

}
