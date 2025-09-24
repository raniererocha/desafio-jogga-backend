import { LeadEntity } from './lead.entity';

export class HistoryEntity {
  private id: number;
  private lead: LeadEntity;
  private action: string;
  private from: string | null;
  private to: string | null;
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

  public getAction(): string {
    return this.action;
  }
  public setAction(value: string): void {
    this.action = value;
  }

  public getFrom(): string | null {
    return this.from;
  }
  public setFrom(value: string | null): void {
    this.from = value;
  }

  public getTo(): string | null {
    return this.to;
  }
  public setTo(value: string | null): void {
    this.to = value;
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
