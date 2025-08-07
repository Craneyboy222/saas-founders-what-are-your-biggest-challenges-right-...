import { EventEmitter } from 'events';

class AppEventEmitter extends EventEmitter {}

const eventEmitter = new AppEventEmitter();

export const emitEvent = (event: string, data: any) => {
  eventEmitter.emit(event, data);
};

export const onEvent = (event: string, callback: (data: any) => void) => {
  eventEmitter.on(event, callback);
};