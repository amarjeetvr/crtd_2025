import express from 'express';
const router = express.Router();
import WebhookEvent from '../../models/studentModels/WebhookEvent.js';

// GET /api/admin/webhooks
router.get('/', async (req, res) => {
  try {
    const { event, verified } = req.query;

    const filter = {};
    if (event) filter.event = event;
    if (verified !== undefined) filter.verified = verified === 'true';

    const webhookLogs = await WebhookEvent.find(filter)
      .sort({ receivedAt: -1 })
      .limit(100);

    res.json(webhookLogs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch events' });
  }
});

export default router;