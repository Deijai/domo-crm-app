import { BaseEntity, ID, ISODateString } from '../../../../shared/model/base.model';
export type PipelineStage = BaseEntity & {
  pipelineId: string;
  name: string;
  orderIndex: number;
  probability?: number;
  color?: string;
  isWonStage?: boolean;
  isLostStage?: boolean;
  active?: boolean;
};
