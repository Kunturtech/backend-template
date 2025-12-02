import { DomainError } from '../DomainError';

export class StringValueObject {
	protected value: string;

	constructor(value: string) {
		if (typeof value !== 'string') {
			throw new DomainError(`Invalid type for StringValueObject. Attempted value: ${value}. Error trace: ${new Error().stack}`);
		}
		this.value = value;
	}

	static create(value: string): StringValueObject {
		return new StringValueObject(value);
	}

	public getValue(): string {
		return this.value;
	}
}
