import React, { useEffect, useRef, useState } from "react";
import ConfirmationModal from "./ConfirmationModal";
import UpdateModal from "./UpdateModal";
const Products = () => {
  const [product, setProduct] = useState([]);
  const [page, setPage] = useState({
    hasNextPage: false,
    hasPreviousPage: false,
    count:1
  });
  const headers = useRef(null)
  const [currPage,setCurrpage]=useState(1)
  const [modal,setModal ]=useState(false)
  const [inventoryModal,setInventoryModal]=useState(false)
  const idToDelete =useRef(null)
  const inventoryId = useRef({
    id:"",
    quantity:""
  })
  const [scopes,setScopes]=useState(null)
  const [loading,setLoading]=useState(false)
  const pageHandler=(updatedPage,operation)=>{

    console.log("insidepagehandler")
    if(page==0){
      console.log("cant be less than 0")
      return;
    }
    const header={
      
    }
    if(operation==="next"){
      header.first=10
      header.endCursor=page?.endCursor
    }
    if(operation==="prev"){
      header.last=10
      header.startCursor=page?.startCursor
    }
    headers.current=header;
    setCurrpage(updatedPage)
 
    
  }
  const cancelHandler =async()=>{
    try {
      setLoading(true)
      const id = idToDelete.current;
     const response = await fetch("/api/orders/cancelOrder",{
        method: "DELETE",
        headers:{
          "id":idToDelete?.current
        }
      });
      const data =await response.json();
      console.log(data)
      if(!data.success){
        alert(data.message);
        return;
      }
      else{
        alert("Order cancelled succesfully")
        setTimeout(() => {
          fetchData()
        }, 10000);
      }
      
    } catch (error) {
      console.log(error)
    }
    finally{
      setLoading(false)
      setModal(false);
    }
  }
  const inventoryHandler = async()=>{
    try {
      setLoading(true)
      const response = await fetch("/api/orders/updateInventory",{
        method: "PATCH",
        headers:{
          ...inventoryId.current
        }
      });
      const data =await response.json();
      console.log(data)
      if(!data.success){
        alert(data.message);
        return;
      }
      else{
        alert("Inventory updated succesfully")
      }
    } catch (error) {
      console.log(error)
    }
    finally{
      setLoading(false)
      setInventoryModal(false);
    }
    
  }
  const fetchData = async () => {
    setLoading(true)
    const response = await fetch("/api/orders/getAllOrders",{
      method: "GET",
      headers:{ ...headers.current}
    });
    const result = await response.json();
    if(!result.success){
      alert(result.message)
      return;
    }
    setPage(result.data[result.data.length - 1]);
    result.data.pop();
    setProduct(result.data);
    setLoading(false)
  };
  const scopeFetch = async()=>{
      const response = await fetch("/api/orders/getScopes");
      const result = await response.json();
      setScopes(result.data.access_scopes)
  }
  useEffect(() => {
    fetchData();
  }, [currPage]);
  useEffect(()=>{
    scopeFetch()
  },[])
  return (
    <div className="p-6 flex flex-col gap-4">
      {/* <h2 className={"text-xl font-semibold" }>Orders</h2> */}
      {scopes && <div>
        <h2>Accessed Scopes</h2>
        {scopes.map((scope)=>(<span><b>{scope.handle}  </b></span>))}
       
      </div>}
      <button className=" w-fit px-3 py-1 border border-gray-400 rounded cursor-pointer" onClick={()=>setInventoryModal(true)}>Update inventory</button>
      <div className="flex justify-between">
        <button
          className={`px-3 py-1 border border-gray-400 rounded cursor-pointer ${
            page?.hasPreviousPage === false ? "opacity-0 invisible" : ""
          }`}
          onClick={()=>pageHandler(currPage-1,'prev')}
          disabled={loading}
        >
          Prev
        </button>
        <span>{currPage} </span>
        <button
          className={`px-3 py-1 border border-gray-400 rounded cursor-pointer ${
            page?.hasNextPage === false ? "opacity-0 invisible" : ""
          }`}
          onClick={()=>pageHandler(currPage+1,'next')}
          disabled={loading}
        >
          Next
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 border-collapse">
          <thead>
            <tr className="border-b border-gray-300 ">
              <th className="p-3 ">Order NO.</th>
              <th className="p-3 ">Items</th>
              <th className="p-3 ">Cancel</th>
            </tr>
          </thead>
          <tbody>
            {product.length > 0 &&
              product.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-gray-200 "
                >
                  <td className="p-3">{item.orderNo}</td>
                  <td className="p-3">
                    <ul className=" pl-6">
                      {item?.items?.length > 0 &&
                        item.items.map((ele, index) => (
                          <li key={index} className="mb-1">
                            {ele.title} - {ele.quantity} Q
                          </li>
                        ))}
                    </ul>
                  </td>
                  <td className="p-3">
                    <button className="px-3 py-1 border border-gray-400 rounded cursor-pointer " onClick={()=>{setModal(true);idToDelete.current=item.id}}>
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
        {modal && <ConfirmationModal setModal={setModal}  handlerFunction={cancelHandler} loading={loading }/>}
      {inventoryModal&&<UpdateModal inventoryId={inventoryId} inventoryHandler={inventoryHandler} loading={loading} setInventoryModal={setInventoryModal}/>}
    </div>
  );
};

export default Products;
