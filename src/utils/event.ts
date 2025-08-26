import { EventEmitter } from 'events';

const eventEmitter = new EventEmitter();

function emitEvent(eventName: string, data: any) {
  eventEmitter.emit(eventName, data);
}

function listenToEvent(eventName: string, callback: (data: any) => void) {
  eventEmitter.on(eventName, callback);
}

export { emitEvent, listenToEvent };