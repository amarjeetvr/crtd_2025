import express from 'express';
import { getTodaySummary, getTodayList, getSeenIds, markSeen, clearSeen, getTodayDoc } from '../../controllers/superAdminControllers/notifications.controller.js';
import emitter from '../../Utils/notificationsEmitter.js';

const router = express.Router();

router.get('/summary/today', getTodaySummary);
router.get('/list/today', getTodayList);
router.get('/seen', getSeenIds);
router.post('/seen', markSeen);
router.delete('/seen', clearSeen);

// DEBUG: return today's AdminNotification document
router.get('/debug/today-doc', getTodayDoc);

// SSE stream: /api/notifications/stream?adminId=...
router.get('/stream', (req, res) => {
	res.setHeader('Content-Type', 'text/event-stream');
	res.setHeader('Cache-Control', 'no-cache');
	res.setHeader('Connection', 'keep-alive');
	res.flushHeaders && res.flushHeaders();

	const onEvent = (payload) => {
		try {
			res.write(`data: ${JSON.stringify(payload)}\n\n`);
		} catch (e) { /* ignore */ }
	};

	emitter.on('notification', onEvent);

	// initial ping so client knows connection established
	res.write(`data: ${JSON.stringify({ type: 'connected', time: new Date().toISOString() })}\n\n`);

	req.on('close', () => {
		emitter.removeListener('notification', onEvent);
		res.end();
	});
});

export default router;
