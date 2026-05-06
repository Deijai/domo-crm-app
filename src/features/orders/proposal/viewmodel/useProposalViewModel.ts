import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Proposal } from '../model/proposal.model';
import { proposalService } from '../service/proposal.service';
import { useProposalStore } from '../store/proposal.store';

export const useProposalViewModel = createEntityViewModel<Proposal>(
  proposalService,
  useProposalStore
);
