import { db } from "../config/sqlLite.js";

export async function logProxyHit({ origin, headers, shop, access_token }) {
  const result = await db.run(
    `INSERT INTO APP_DATA (origin, headers, shop, access_token) VALUES (?, ?, ?, ?)`,
    [origin, JSON.stringify(headers), shop, access_token]
  );
  console.log("Inserted new row with id:", result.lastID);
  return result.lastID;
}

