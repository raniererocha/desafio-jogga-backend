import { Status } from '@prisma/client';
import { StatusEntity } from 'src/app/modules/leads/entity/status.entity';

export class StatusTransform {
  static fromDb(status: Status) {
    const statusEntity = new StatusEntity();
    statusEntity.setId(status.id);
    statusEntity.setName(status.name);
    statusEntity.setCreatedAt(status.createdAt);
    statusEntity.setUpdatedAt(status.updatedAt);
    statusEntity.setDeletedAt(status.deletedAt);

    return statusEntity;
  }
}
