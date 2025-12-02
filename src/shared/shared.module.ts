import { Module } from '@nestjs/common';
import { EventEmitterModule } from '@nestjs/event-emitter/dist/event-emitter.module';
import { EventEmitterBus } from './infrastructure/bus/eventEmitter.bus';
import { Encrypt } from './infrastructure/utils/encrypt';

@Module({
	imports: [
		EventEmitterModule.forRoot({
			wildcard: false,
			delimiter: '.',
			newListener: false,
			removeListener: false,
			maxListeners: 10,
			verboseMemoryLeak: false,
			ignoreErrors: false,
		}),
	],
	providers: [
		EventEmitterBus,
		Encrypt,
	],
	exports: [
		EventEmitterBus,
		Encrypt,
	],
})
export class SharedModule {}
