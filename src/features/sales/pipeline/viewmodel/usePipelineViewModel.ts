import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Pipeline } from '../model/pipeline.model';
import { pipelineService } from '../service/pipeline.service';
import { usePipelineStore } from '../store/pipeline.store';

export const usePipelineViewModel = createEntityViewModel<Pipeline>(
  pipelineService,
  usePipelineStore
);
