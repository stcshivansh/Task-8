import ShopifySession from "../models/session.model.js";
export async function getAccessToken() {
  try {
    const session = await ShopifySession.findOne();
    if (!session) {
      console.warn("No Shopify session found in DB");
      return null;
    }
    return session.accessToken;
  } catch (error) {
    console.error("Error fetching Shopify access token:", error);
    return null;
  }
}