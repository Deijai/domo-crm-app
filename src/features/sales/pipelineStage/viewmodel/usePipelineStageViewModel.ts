import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { PipelineStage } from '../model/pipelineStage.model';
import { pipelineStageService } from '../service/pipelineStage.service';
import { usePipelineStageStore } from '../store/pipelineStage.store';

export const usePipelineStageViewModel = createEntityViewModel<PipelineStage>(
  pipelineStageService,
  usePipelineStageStore
);
