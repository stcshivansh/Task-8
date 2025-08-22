import ShopifySession from "../models/session.model.js";
import { Session } from "@shopify/shopify-api";

export default class MongoSessionStorage {
  async storeSession(session) {

    console.log("Saving session:", session);

    await ShopifySession.findOneAndUpdate(
      { id: session.id },
      {...session},
      { upsert: true, new: true }
    );
    return true;
  }

  async loadSession(id) {
    const data = await ShopifySession.findOne({ id });
    if (!data) return undefined;

    console.log("Loaded session from Mongo:", data);

    const session = new Session(data.id);

    Object.assign(session, {
      ...data.toObject(),
      expires: data.expires ? new Date(data.expires) : undefined, 
    });
      return session;
    }

  async deleteSession(id) {
    await ShopifySession.deleteOne({ id });
    return true;
  }

  async deleteSessions(ids) {
    await ShopifySession.deleteMany({ id: { $in: ids } });
    return true;
  }

  async findSessionsByShop(shop) {
    return await ShopifySession.find({ shop });
  }
}
