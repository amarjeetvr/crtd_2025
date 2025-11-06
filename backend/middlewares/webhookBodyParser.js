// middleware/webhookBodyParser.js
export default function webhookBodyParser(req, res, next) {
  if (req.originalUrl === "/api/payment/webhook" && req.body) {
    try {
      req.rawBody = req.body.toString("utf8");
      req.body = JSON.parse(req.rawBody);
    } catch (err) {
      return res.status(400).send("Invalid JSON body from Razorpay webhook.");
    }
  }
  next();
}
