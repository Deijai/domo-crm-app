import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { ProposalItem } from '../model/proposalItem.model';

export const useProposalItemStore = createEntityStore<ProposalItem>();
