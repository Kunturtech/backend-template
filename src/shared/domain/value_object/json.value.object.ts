import { DomainError } from '../DomainError';

export class JsonValueObject {
	protected value: string;

	constructor(value: object) {
		if (typeof value !== 'object' || value === null) {
			throw new DomainError(`Invalid type for JsonValueObject. Attempted value: ${value}. Error trace: ${new Error().stack}`);
		}
		this.value = JSON.stringify(value);
	}

	public getValue(): object {
		return JSON.parse(this.value);
	}

	public toString(): string {
		return this.value;
	}
}
