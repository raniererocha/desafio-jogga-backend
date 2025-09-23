export enum StatusEnum {
  NEW = 'novo',
  IN_CONTACT = 'em contato',
  CONVERTED = 'convertido',
}
export class LeadEntity {
  private id: number;
  private uuid: string;
  private name: string;
  private email: string;
  private phone: string;
  private slug: string;
  private status: StatusEnum;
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

  public getEmail(): string {
    return this.email;
  }
  public setEmail(value: string): void {
    this.email = value;
    this.generateSlug();
  }

  public getPhone(): string {
    return this.phone;
  }
  public setPhone(value: string): void {
    this.phone = value;
    this.generateSlug();
  }

  public getStatus(): StatusEnum {
    return this.status;
  }
  public setStatus(value: StatusEnum): void {
    this.status = value;
    this.generateSlug();
  }

  public getSlug(): string {
    return this.slug;
  }

  private generateSlug() {
    this.slug = `${this.name?.replace(/\s+/g, '').toUpperCase()}-${this.phone?.replace(/\D+/g, '')}-${this.email.toUpperCase()}`;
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
