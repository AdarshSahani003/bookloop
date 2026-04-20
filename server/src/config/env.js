import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../../../.env") });

const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT || 5000),
  mongoUri: process.env.MONGODB_URI || "",
  jwtSecret: process.env.JWT_SECRET || "",
  clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
  uploadProvider: process.env.UPLOAD_PROVIDER || "local",
  uploadDir: process.env.UPLOAD_DIR || "uploads",
  borrowCreditCost: Number(process.env.BORROW_CREDIT_COST || 1),
  lendCreditReward: Number(process.env.LEND_CREDIT_REWARD || 1),
  returnCreditReward: Number(process.env.RETURN_CREDIT_REWARD || 0),
  paymentProvider: process.env.PAYMENT_PROVIDER || "stripe",
  stripeSecretKey: process.env.STRIPE_SECRET_KEY || "",
  stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET || "",
  stripePriceId: process.env.STRIPE_PRICE_ID || "",
  adminEmailSeed: process.env.ADMIN_EMAIL_SEED || "",
  adminPasswordSeed: process.env.ADMIN_PASSWORD_SEED || ""
};

export default env;
