import { verifyFirebaseToken } from "../services/firebase-admin";
import { db } from "../db/mysql";

export default {
  id: "verify-firebase-token",
  method: "POST",
  path: "/auth/verify",

  handler: async ({ body }: { body: any }) => {
    const { idToken } = body;

    const decoded = await verifyFirebaseToken(idToken);
    const phone = decoded.phone_number;

    const [rows] = await db.query(
      "SELECT * FROM users WHERE phone = ?",
      [phone]
    );

    if ((rows as any[]).length === 0) {
      await db.query(
        "INSERT INTO users (phone, verified) VALUES (?, true)",
        [phone]
      );
    } else {
      await db.query(
        "UPDATE users SET verified = true WHERE phone = ?",
        [phone]
      );
    }

    return { phone, verified: true };
  },
};
