import express from "express"
import { getOrders,cancelOrder,updateInventory,getScopes } from "../controllers/product.controller.js"
const router = express()
router.get('/getAllOrders',getOrders)
router.delete('/cancelOrder',cancelOrder)
router.patch('/updateInventory',updateInventory)
router.get('/getScopes',getScopes)
export default router