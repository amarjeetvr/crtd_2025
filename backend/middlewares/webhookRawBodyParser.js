// middleware/webhookRawBodyParser.js
import bodyParser from "body-parser";

export default bodyParser.raw({ type: "application/json" });
