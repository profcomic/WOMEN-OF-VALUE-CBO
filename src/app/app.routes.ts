import { Routes } from '@angular/router';
import { HomeComponent } from './modules/home/home';
import { OurStoryComponent } from './modules/our-profile/our-story/our-story';
import { FounderComponent } from './modules/our-profile/founder/founder';
import { MissionVisionComponent } from './modules/our-profile/mission-vision/mission-vision';
import { TeamComponent } from './modules/our-profile/team/team';
import { CodeOfConductComponent } from './modules/our-profile/team/code-of-conduct/code-of-conduct';
import { PartnersComponent } from './modules/our-profile/partners/partners';
import { ArmsComponent } from './modules/our-community/our-arms/our-arms';
import { GrowthLadderComponent } from './modules/our-impact/growth-ladder/growth-ladder';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'our-profile/our-story', component: OurStoryComponent },
  { path: 'our-profile/founder', component: FounderComponent },
  { path: 'our-profile/mission-vision', component: MissionVisionComponent },
  { path: 'our-profile/team', component: TeamComponent },
  { path: 'code-of-conduct', component: CodeOfConductComponent},
  { path: 'our-profile/partners', component: PartnersComponent },
  { path: 'our-community/our-arms', component: ArmsComponent },
  { path: 'growth-ladder', component: GrowthLadderComponent }
];


