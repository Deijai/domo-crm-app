import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { ProposalItem } from '../model/proposalItem.model';
import { proposalItemService } from '../service/proposalItem.service';
import { useProposalItemStore } from '../store/proposalItem.store';

export const useProposalItemViewModel = createEntityViewModel<ProposalItem>(
  proposalItemService,
  useProposalItemStore
);
