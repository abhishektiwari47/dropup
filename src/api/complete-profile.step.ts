import { db } from "../db/mysql";

export default {
  id: "complete-profile",
  method: "POST",
  path: "/auth/complete-profile",

  handler: async ({ body }: { body: any }) => {
    const { phone, name } = body;

    await db.query(
      "UPDATE users SET name = ? WHERE phone = ?",
      [name, phone]
    );

    return { success: true };
  },
};
