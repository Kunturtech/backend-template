import { User, UserPrimitiveProps } from '../../user';
import { UserEmailMother } from './user.email.mother';
import { UserIdMother } from './user.id.mother';
import { UserPasswordMother } from './user.password.mother';
import { UserUsernameMother } from './user.username.mother';

export class UserMother {
	static create(props: UserPrimitiveProps): User {
		return User.create(props);
	}

	static random(): User {
		return UserMother.create({
			id: UserIdMother.random().getValue(),
			username: UserUsernameMother.random().getValue(),
			email: UserEmailMother.random().getValue(),
			password: UserPasswordMother.random().getValue(),
		});
	}
}
