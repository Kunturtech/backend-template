import { AggregateRoot } from '../../shared/domain/aggregate/aggregate.root';
import { UserId } from './user.id';
import { UserEmail } from './user.email';
import { UserUsername } from './user.username';
import { UserPassword } from './user.password';
import { UserCreatedDomainEvent } from './domainEvents/user.created.domain.event';
import { DateValueObject } from 'src/shared/domain/value_object/date.value.object';
import { StringValueObject } from 'src/shared/domain/value_object/string.value.object';

export interface UserPrimitiveProps {
	id: string;
	email: string;
	username: string;
	password?: string;
	createdAt?: Date;
}

export class User extends AggregateRoot {
	private readonly id: UserId;
	private readonly email: UserEmail;
	private readonly password: UserPassword;
	private readonly username: StringValueObject;
	readonly createdAt: DateValueObject;

	constructor(props: UserPrimitiveProps) { 
		super();
		this.id = UserId.create(props.id);
		this.email = UserEmail.create(props.email);
		this.password = UserPassword.fromHashed(props.password);
		this.username = StringValueObject.create(props.username);
		this.createdAt = DateValueObject.create(props.createdAt);
	}

	public static create(props: UserPrimitiveProps): User {
		const user = new User({
			...props,
			createdAt: new Date()
		});

		user.addDomainEvent(
			new UserCreatedDomainEvent({
				id: user.id.getValue(),
				user,
				eventId: user.id.getValue(),
				occurredOn: new Date().toISOString(),
			}),
		);

		return user;
	}

	public getId(): string {
		return this.id.getValue();
	}

	public getEmail(): string {
		return this.email.getValue();
	}

	public getUsername(): string {
		return this.username.getValue();
	}

	public getPassword(): string {
		return this.password.getValue();
	}

	public comparePassword(plain: string): boolean {
		return this.password.compare(plain);
	}

	public toPrimitives(): UserPrimitiveProps {
		return {
			id: this.id.getValue(),
			email: this.email.getValue(),
			username: this.username.getValue(),
			password: this.password.getValue(),
		};
	}
}
