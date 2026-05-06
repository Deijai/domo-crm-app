import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Signature } from '../model/signature.model';
import { signatureService } from '../service/signature.service';
import { useSignatureStore } from '../store/signature.store';

export const useSignatureViewModel = createEntityViewModel<Signature>(
  signatureService,
  useSignatureStore
);
