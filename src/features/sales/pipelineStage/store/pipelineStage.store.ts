import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { PipelineStage } from '../model/pipelineStage.model';

export const usePipelineStageStore = createEntityStore<PipelineStage>();
