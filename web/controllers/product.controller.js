import { getOrderService,cancelOrderService, updateInventoryService,getScopesService } from "../services/product.service.js";

export const getOrders = async(req,res)=>{
    try {
        const {first,startcursor,endcursor,last}= req.headers
        if(first && last)return res.status(400).json({success:false,message:"first or last is required"})
        if(!first && !last){
            const orders = await getOrderService(10);
            return res.status(200).json({success:true,data:orders});
        }
        const after = endcursor || null;
        const before = startcursor || null;
        const orders = await getOrderService(first,after,last,before);
        return res.status(200).json({success:true,data:orders})
    } catch (error) {
        return res.status(500).json({success:false, message: error.message });
    }
}
export const cancelOrder = async(req,res)=>{
    try {
        const id = req.headers.id
        if(!id)return res.status(401).json({success:false,message:"Please give id to cancel order"})
        const response = await cancelOrderService(id);
    
        if(response?.data?.orderCancel?.userErrors?.length>0){
            return res.status(400).json({
                success:false,
                message:response?.data?.orderCancel?.userErrors[0]?.message
            })
        }
        else if(response?.errors?.length>0){
            return res.status(400).json({
                success:false,
                message:response?.errors[0]?.message
            })
        }
        return res.status(200).json({
            success:true,
            data:response
        })
    } catch (error) {
        console.error("GraphQL error", error);
        return res.status(500).json({success:false, message: error.message });
    }
}
export const updateInventory = async(req,res)=>{
    try {
        const {id,quantity}= req.headers
        if(!id || !quantity)return res.status(401).json({success:false,message:"Please give id or quantity to Update inventory"})
        const response = await updateInventoryService(id,quantity);
        if(response?.errors?.length>0){
            return res.status(400).json({
                success:false,
                message:response?.errors[0]?.message
            })
        }
        return res.status(200).json({
            success:true,
            data:response
        })
    } catch (error) {
        console.error("GraphQL error", error);
        return res.status(500).json({success:false, message: error.message });
    }
}
export const getScopes = async(req,res)=>{
    try {
        const response = await getScopesService();
        return res.status(200).json({
            success:true,
            data:response
        })
    } catch (error) {
        console.error("GraphQL error", error);
        return res.status(500).json({success:false, message: error.message });
    }

}