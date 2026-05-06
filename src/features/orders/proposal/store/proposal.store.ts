import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Proposal } from '../model/proposal.model';

export const useProposalStore = createEntityStore<Proposal>();
