import { DomainError } from '../DomainError';

export class IntValueObject {
	protected value: number;

	constructor(value: number) {
		if (typeof value !== 'number') {
			throw new DomainError(`Invalid type for IntValueObject. Attempted value: ${value}. Error trace: ${new Error().stack}`);
		}
		this.value = value;
	}

	public getValue(): number {
		return this.value;
	}

	public isBiggerThan(other: IntValueObject): boolean {
		return this.value > other.getValue();
	}

	public toString(): string {
		return this.value.toString();
	}
}
