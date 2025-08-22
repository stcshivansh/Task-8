import { ChildProcess } from "child_process";
import crypto, { sign } from "crypto";

const verifyProxy = (req, res, next) => {

  const { signature } = req.query;
    if(!signature) return res.status(401).json({
        success:false,
        message:"Unauthorized"
    });
    //query example test-store0077.myshopify.com&logged_in_customer_id=&signature
    //replace will remove signature from the query
    //decodeURI component will do encoded chars to text chars aman%20sir to aman sir

  const queryURI = req._parsedUrl.query
    .replace(/&signature=[^&]*/,"")
    .split("&")
    .map(x => decodeURIComponent(x))
    .sort()
    .join("");

    //createhmac will create a hmac object ready for update
    //shopify api secret will be automatically give by shopify
    //update will feed the queriuri to created hmac
    //digest will return the final signature
    
  const calculatedSignature = crypto
    .createHmac("sha256", process.env.SHOPIFY_API_SECRET)
    .update(queryURI, "utf-8")
    .digest("hex");

  if (calculatedSignature === signature) {
    console.log("matched")
    next();
  } else {
    return res.status(401).json({
        success:false,
        message:"Unauthorized"
    });
  }
};

export  {verifyProxy};
