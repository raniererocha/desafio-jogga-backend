export class StatusEntity {
  private id: number;
  private uuid: string;
  private name: string;
  private createdAt: Date;
  private updatedAt: Date;
  private deletedAt: Date | null;

  public getId(): number {
    return this.id;
  }
  public setId(value: number): void {
    this.id = value;
  }

  public getUuid(): string {
    return this.uuid;
  }
  public setUuid(value: string): void {
    this.uuid = value;
  }

  public getName(): string {
    return this.name;
  }
  public setName(value: string): void {
    this.name = value;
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
