import { LeadHistoryActionEnum } from '../enum/lead-history-action.enum';
import { LeadEntity } from './lead.entity';

export class HistoryEntity {
  private id: number;
  private lead: LeadEntity;
  private action: LeadHistoryActionEnum;
  private createdAt: Date;
  private updatedAt: Date;
  private deletedAt: Date | null;

  public getId(): number {
    return this.id;
  }
  public setId(value: number): void {
    this.id = value;
  }

  public getLead(): LeadEntity {
    return this.lead;
  }
  public setLead(value: LeadEntity): void {
    this.lead = value;
  }

  public getAction(): LeadHistoryActionEnum {
    return this.action;
  }
  public setAction(value: LeadHistoryActionEnum): void {
    this.action = value;
  }

  public getCreatedAt(): Date {
    return this.createdAt;
  }
  public setCreatedAt(value: Date): void {
    this.createdAt = value;
  }

  public getUpdatedAt(): Date {
    return this.updatedAt;
  }
  public setUpdatedAt(value: Date): void {
    this.updatedAt = value;
  }

  public getDeletedAt(): Date | null {
    return this.deletedAt;
  }
  public setDeletedAt(value: Date | null): void {
    this.deletedAt = value;
  }
}
