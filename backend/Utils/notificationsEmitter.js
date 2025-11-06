import EventEmitter from 'events';

class NotificationsEmitter extends EventEmitter {
	emit(eventName, ...args) {
		try {
			// log useful details for debugging but avoid noisy output for non-notification events
			if (eventName === 'notification') {
				console.log('[notificationsEmitter] emit ->', JSON.stringify(args[0] || {}));
			}
		} catch (e) { /* ignore logging errors */ }
		return super.emit(eventName, ...args);
	}
}

const emitter = new NotificationsEmitter();

export default emitter;
