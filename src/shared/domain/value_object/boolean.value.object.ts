import { DomainError } from '../DomainError';

export class BooleanValueObject {
	protected value: boolean;

	constructor(value: boolean) {
		if (typeof value !== 'boolean') {
			throw new DomainError(`Invalid type for BooleanValueObject. Attempted value: ${value}. Error trace: ${new Error().stack}`);
		}
		this.value = value;
	}

	public getValue(): boolean {
		return this.value;
	}
}
