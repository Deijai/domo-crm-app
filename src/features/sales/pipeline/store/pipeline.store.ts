import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Pipeline } from '../model/pipeline.model';

export const usePipelineStore = createEntityStore<Pipeline>();
