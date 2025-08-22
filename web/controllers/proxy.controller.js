import { db } from "../config/sqlLite.js";
import { getAccessToken } from "../utils/getATfromMongo.js";
import { logProxyHit } from "../utils/sqlFucntion.js";

export const proxyHit = async (req, res) => {
  try {
    console.log("inside the controller ")
    const origin = req.headers["origin"] || "unknown";
    const headers = req.headers;
    const shop = req.query.shop || req.body.shop || "unknown";
    const access_token = req.headers["x-shopify-access-token"]|| await getAccessToken()  || "no-token";

    await logProxyHit({ origin, headers, shop, access_token });


    return res.status(200).json({
      success: true,
      data: "You log has been succesfully saved"
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, error: "Failed to log proxy hit" });
  }
};
export const fetchLogs = async(req,res)=>{
      try {
    const rows = await db.all("SELECT * FROM APP_DATA ORDER BY created_at DESC");
     const formattedRows = rows.map(row => ({
      ...row,
      headers: JSON.parse(row.headers)
    }));
    return res.status(200).json({
      success: true,
      data:formattedRows
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, error: "Failed to log proxy hit" });
  }
}