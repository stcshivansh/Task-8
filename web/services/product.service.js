import { apiConnector } from "./axios.js";
import { axiosInstance2 } from "./axios.js";
export const getOrderService = async (first,after,last,before) => {
    try {
        const query = `
        query getOrders($first: Int, $after: String,$last: Int, $before: String){
            orders(first: $first, after: $after,last:$last,before:$before, query: "fulfillment_status:unfulfilled AND status:open", reverse: true) {
                edges {
                    node {
                        id
                        name
                        lineItems(first: 20) {
                            edges {
                                node {
                                    
                                    title
                                    quantity
                                }
                            }
                        }
                    }
                    }
                    pageInfo {
                        endCursor
                        hasNextPage
                        hasPreviousPage
                        startCursor
                        }
                }
             productsCount {
                count
             }
        }
        `;
        const variables={
      
        }
        if(first){
            variables.first= +first,
            variables.after= after
        }
        if(last){
            variables.last= +last,
            variables.before=before
        }
        const response = await apiConnector("POST", { query ,variables});
        const mappedData = response?.data?.orders?.edges.map((ele)=>({
                id:ele?.node?.id,
                orderNo:ele?.node?.name,
                cancelReason:ele?.node?.cancelReason,
                items: ele?.node?.lineItems?.edges.map((item) => ({
                    id: item?.node?.id,
                    title: item?.node?.title,
                    quantity: item?.node?.quantity,
                }))
        }))
        mappedData.push(response?.data?.orders?.pageInfo)
        mappedData[mappedData.length-1].count=response?.data?.productsCount?.count||null
        const filteredData = mappedData.filter((ele)=>ele.cancelReason==null)
        return mappedData;
    } catch (error) {
        console.error("GraphQL error in service", error);
        throw error;
    }
};

export const cancelOrderService = async(id)=>{
    try {
        const query =`
            mutation OrderCancel($orderId: ID!, $restock: Boolean!, $reason: OrderCancelReason! ) {
                orderCancel( orderId: $orderId,
                    reason: $reason,
                    restock: $restock,
                    refund: true
                    ) {
                    job {
                        id
                        done
                    }
                    userErrors {
                        field
                        message
                    }
                }
                }
        `
        const response = await apiConnector('POST',{query,variables:{
            orderId: id,
            restock:true,
            reason:"OTHER"
        }})
        return response
    } catch (error) {
        console.error("GraphQL error in service", error);
        throw error;
    }
}
export const updateInventoryService = async(inputId,quantity)=>{
    try {
        let gid = inputId;
        if (!inputId.startsWith("gid://")) {
            gid = `gid://shopify/ProductVariant/${inputId}`;
        }
        const query1 =`
            query getVariantInventory($id: ID!) {
                productVariant(id: $id) {
                    title
                    inventoryItem {
                        id
                    }
                }
            }

        `
        const response = await apiConnector('POST',{query:query1,variables:{
            id:gid
        }})
        const inventoryId = response?.data?.productVariant?.inventoryItem?.id
        if (!inventoryId) {
           throw new Error("No inventory item found for variant.")
        }
        const query2 =`
            mutation setInventory($input: InventorySetQuantitiesInput!) {
                inventorySetQuantities(input: $input) {
                    userErrors {
                        field
                        message
                    }
                }
            }
        `
        const response2 = await apiConnector('POST',{query:query2,variables:{
            input:{
                reason: "restock",
                name:"available",
                ignoreCompareQuantity:true,
                quantities: [{
                    inventoryItemId: inventoryId,
                    locationId: process.env.LOCATIONID,
                    quantity: +quantity
                }]
            }
        }})
        return response2
    } catch (error) {
        console.error("GraphQL error in service", error);
        throw error;
    }
}
export const getScopesService = async()=>{
    try {
        const response = await axiosInstance2.get()
        return response.data
    } catch (error) {
        console.error("GraphQL error in service", error);
        throw error;
    }
}