import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Team } from '../model/team.model';
import { teamService } from '../service/team.service';
import { useTeamStore } from '../store/team.store';

export const useTeamViewModel = createEntityViewModel<Team>(
  teamService,
  useTeamStore
);
