import { DomainError } from '../DomainError';

export class DateValueObject {
  protected value: Date;

  constructor(value?: Date) {
    if (value !== undefined && !(value instanceof Date)) {
      throw new DomainError(`Invalid type for DateValueObject. Attempted value: ${value}. Error trace: ${new Error().stack}`);
    }
    this.value = value? value : new Date();
  }

  static create(value?: Date): DateValueObject {
    return new DateValueObject(value);
  }

  public getValue(): Date {
    return this.value;
  }

  public toDate(): Date {
    return new Date(this.value);
  }

  public timestamp(): number {
    return new Date(this.value).getTime();
  }
}
