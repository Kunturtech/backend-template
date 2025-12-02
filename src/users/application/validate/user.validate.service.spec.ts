import { Test } from '@nestjs/testing';
import { UserValidateService } from './user.validate.service';
import { UserMemoryRepository } from '../../infrastructure/persistence/user.memory.repository';
import { User } from '../../domain/user';

describe('User', () => {
	let userValidateService: UserValidateService;
	let userRepository: UserMemoryRepository;

	beforeEach(async () => {
		const moduleRef = await Test.createTestingModule({
			providers: [
				{
					provide: 'IUserRepository',
					useValue: {
						findByUsername: jest.fn(),
					},
				},
				UserValidateService,
			],
		}).compile();

		userValidateService = moduleRef.get<UserValidateService>(UserValidateService);
		userRepository = moduleRef.get<UserMemoryRepository>('IUserRepository');
	});

	describe('validate', () => {
		it('should be save', async () => {
			const passwordUser = '12345678';
			const mockUser = new User({
				id: '',
				email: 'test@test.com',
				username: 'test',
				password: passwordUser,
			});

			jest.spyOn(mockUser, 'comparePassword').mockReturnValue(true);
			jest.spyOn(userRepository, 'findByUsername').mockImplementation(async () => mockUser);

			const find = await userValidateService.execute(mockUser.getUsername(), passwordUser);

			expect(userRepository.findByUsername).toBeCalled();
			expect(find.getId()).toEqual(mockUser.getId());
			expect(find.getUsername()).toEqual(mockUser.getUsername());
		});
	});
});
