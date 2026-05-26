import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { VotingsComponent } from './components/votings/votings.component';
import { NewVotingComponent } from './components/new-voting/new-voting.component';

export const routes: Routes = [
    {
        path:'header',
        component:HeaderComponent

    },
    {
        path:'footer',
        component:FooterComponent

    },
    {
        path:'votings',
        component:VotingsComponent

    },
    {
        path:'new-voting',
        component:NewVotingComponent

    }


];
