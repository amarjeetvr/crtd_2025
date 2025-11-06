import User from '../../models/LandingPageModels/user.model.js';
import Student from '../../models/studentModels/personalDetails.model.js';
import CareerGuidence from '../../models/studentModels/CareerGuidence.model.js';
import JobApplication from '../../models/studentModels/jobApplication.model.js';
import ContactInquiry from '../../models/superAdminModels/inquiry.js';
import AdminNotification from '../../models/superAdminModels/adminNotification.model.js';

// Helper: YYYY-MM-DD key for a Date
const dateKeyFor = (d = new Date()) => {
  const dt = new Date(d);
  return dt.toISOString().split('T')[0];
};

// DELETE /api/notifications/seen?adminId=...  (debug helper: clears today's seen ids for the admin)
export const clearSeen = async (req, res) => {
  try {
    const adminId = req.query.adminId || req.body?.adminId || 'system';
    const dateKey = dateKeyFor();
    const result = await AdminNotification.findOneAndDelete({ adminId, dateKey });
    if (result) return res.json({ success: true, message: 'Cleared today seen ids', data: result });
    return res.json({ success: true, message: 'No seen ids to clear for today' });
  } catch (err) {
    console.error('clearSeen err', err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// Helper: start/end of day
const dayBounds = (d = new Date()) => {
  const start = new Date(d);
  start.setHours(0,0,0,0);
  const end = new Date(d);
  end.setHours(23,59,59,999);
  return { start, end };
};

// GET /api/notifications/summary/today

export const getTodaySummary = async (req, res) => {
  try {
    const { start, end } = dayBounds(new Date());

    // Users created today
    const todaySignups = await User.countDocuments({ createdAt: { $gte: start, $lte: end } });

  // Registered users activated today: Student model doesn't have a reliable
  // startDate field across deployments. Use User.membershipStatus === 'Active'
  // with createdAt within today to approximate "activations".
  const todayActivations = await User.countDocuments({ membershipStatus: 'Active', createdAt: { $gte: start, $lte: end } }).catch(() => 0);

    // Pending tickets today (career guidance). Use case-insensitive match
    // for status to handle 'Pending' vs 'pending'.
    let ticketCount = 0;
    try {
      ticketCount = await CareerGuidence.countDocuments({ status: { $regex: /^pending$/i }, createdAt: { $gte: start, $lte: end } });
    } catch (e) {
      ticketCount = 0;
    }

    // Today's job applications (treat statuses containing 'apply' or 'applied' as candidate for interview)
    const appQuery = {
      appliedDate: { $gte: start, $lte: end },
      $or: [
        { applicationStatus: { $regex: /apply/i } },
        { applicationStatus: { $regex: /applied/i } },
        { applicationStatus: { $exists: true } },
      ],
    };
    const appCount = await JobApplication.countDocuments(appQuery);

    // Contact inquiries today
    let inquiryCount = 0;
    try {
      inquiryCount = await ContactInquiry.countDocuments({ createdAt: { $gte: start, $lte: end } });
    } catch (e) {
      inquiryCount = 0;
    }

    const total = (todaySignups || 0) + (todayActivations || 0) + (ticketCount || 0) + (appCount || 0) + (inquiryCount || 0);

    // Full breakdown for Topbar and other clients
    const breakdown = [
      { type: 'signup', count: todaySignups, title: "New Account Sign-Ups", summary: `${todaySignups} new signups today`, link: '/admin/Users' },
      { type: 'activation', count: todayActivations, title: "Registered Users", summary: `${todayActivations} users activated today`, link: '/admin/Users' },
      { type: 'ticket', count: ticketCount, title: "New Ticket Raise", summary: `${ticketCount} tickets pending today`, link: '/admin/ticket' },
      { type: 'applications', count: appCount, title: "Today's New Application For Interview", summary: `${appCount} new applications today`, link: '/admin/Applications' },
      { type: 'inquiry', count: inquiryCount, title: "Today's Inquiries", summary: `${inquiryCount} new inquiries today`, link: '/admin/contact' },
    ];

    res.json({ success: true, data: { total, breakdown } });
  } catch (err) {
    console.error('getTodaySummary err', err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/notifications/list/today
export const getTodayList = async (req, res) => {
  try {
    const { start, end } = dayBounds(new Date());
    const items = [];

    // For each type, create a notification item only if count > 0
    const summaryRes = await getTodaySummaryInternal();
    const { breakdown } = summaryRes;

    breakdown.forEach((b) => {
      if ((b.count || 0) > 0) {
        // include the count in the id so that when the count changes the id
        // changes and the notification is considered new (not previously seen)
        const id = `${b.type}-${dateKeyFor()}-${b.count}`;
        items.push({ id, type: 'info', module: 'Admin', title: b.title, summary: b.summary, time: new Date().toISOString(), count: b.count, link: b.link });
      }
    });

    res.json({ success: true, data: items });
  } catch (err) {
    console.error('getTodayList err', err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};

// DEBUG: return today's AdminNotification document for an adminId
export const getTodayDoc = async (req, res) => {
  try {
    const adminId = req.query.adminId || 'system';
    const now = new Date();
    const dateKey = now.toISOString().slice(0, 10);
    const doc = await AdminNotification.findOne({ adminId, dateKey }).lean().catch(() => null);
    return res.json({ success: true, data: doc });
  } catch (err) {
    console.error('getTodayDoc error', err);
    return res.status(500).json({ success: false, error: 'server error' });
  }
};

// Internal helper to reuse summary logic synchronously
const getTodaySummaryInternal = async () => {
  const { start, end } = dayBounds(new Date());
  const todaySignups = await User.countDocuments({ createdAt: { $gte: start, $lte: end } }).catch(() => 0);
  // Use User.membershipStatus for activations (Student.startDate may not exist)
  const todayActivations = await User.countDocuments({ membershipStatus: 'Active', createdAt: { $gte: start, $lte: end } }).catch(() => 0);
  // Case-insensitive pending status for tickets
  const ticketCount = await CareerGuidence.countDocuments({ status: { $regex: /^pending$/i }, createdAt: { $gte: start, $lte: end } }).catch(() => 0);
  const appCount = await JobApplication.countDocuments({ appliedDate: { $gte: start, $lte: end } }).catch(() => 0);
  const inquiryCount = await ContactInquiry.countDocuments({ createdAt: { $gte: start, $lte: end } }).catch(() => 0);
  const breakdown = [
    { type: 'signup', count: todaySignups, title: "New Account Sign-Ups", summary: `${todaySignups} new signups today`, link: '/admin/Users' },
    { type: 'activation', count: todayActivations, title: "Registered Users", summary: `${todayActivations} users activated today`, link: '/admin/Users' },
    { type: 'ticket', count: ticketCount, title: "New Ticket Raise", summary: `${ticketCount} tickets pending today`, link: '/admin/contact' },
    { type: 'applications', count: appCount, title: "Today's New Application For Interview", summary: `${appCount} new applications today`, link: '/admin/Applications' },
    { type: 'inquiry', count: inquiryCount, title: "Today's Inquiries", summary: `${inquiryCount} new inquiries today`, link: '/admin/contact' },
  ];
  return { total: breakdown.reduce((s, b) => s + (b.count || 0), 0), breakdown };
};

// GET /api/notifications/seen?adminId=...
export const getSeenIds = async (req, res) => {
  try {
    const adminId = req.query.adminId || 'system';
    const dateKey = dateKeyFor();
  const doc = await AdminNotification.findOne({ adminId, dateKey });
    const seenIds = doc ? Array.from(new Set(doc.seenIds || [])) : [];
    // Return stored seen ids exactly as persisted. We intentionally avoid
    // normalizing to a type-date prefix here so that marking an aggregated
    // notification as seen does not permanently hide future distinct
    // notification IDs for the same type (e.g. count/timestamp changes).
    res.json({ success: true, data: seenIds });
  } catch (err) {
    console.error('getSeenIds err', err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/notifications/seen { adminId, ids }
export const markSeen = async (req, res) => {
  try {
    const { adminId = 'system', ids = [] } = req.body || {};
    if (!Array.isArray(ids)) return res.status(400).json({ success: false, message: 'ids must be array' });
    const dateKey = dateKeyFor();
    // Persist incoming ids exactly as provided. Do not normalize to a
    // type-date prefix: storing the exact notification id ensures that
    // when the notification id changes (e.g. count or timestamp appended)
    // it will be considered a new, unseen notification.
    const sanitized = ids.map(s => (typeof s === 'string' ? s : String(s)));
    const upd = await AdminNotification.findOneAndUpdate(
      { adminId, dateKey },
      { $addToSet: { seenIds: { $each: sanitized } } },
      { upsert: true, new: true }
    );
    const returned = Array.from(new Set(upd.seenIds || []));
    res.json({ success: true, data: returned });
  } catch (err) {
    console.error('markSeen err', err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Note: functions are exported directly where declared (export const ...)
