import { GenerateUuid } from '../../infrastructure/utils/generate.uuid';
import { DomainError } from '../DomainError';

export class UniqueValueObject {
	private value: string;

	constructor(id: string) {
		if (typeof id !== 'string') {
			throw new DomainError(`Invalid type for UniqueValueObject. Attempted value: ${id}. Error trace: ${new Error().stack}`);
		}
		this.value = id;
	}

	static create(id?: string): UniqueValueObject {
		return id? new UniqueValueObject(id) : new UniqueValueObject(GenerateUuid.new());
	}

	public equals(other: UniqueValueObject): boolean {
		return this.value === other.getValue();
	}

	public getValue(): string {
		return this.value;
	}
}
