import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Signature } from '../model/signature.model';

export const useSignatureStore = createEntityStore<Signature>();
