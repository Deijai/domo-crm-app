import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Team } from '../model/team.model';

export const useTeamStore = createEntityStore<Team>();
