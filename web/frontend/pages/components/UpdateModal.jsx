import React, { useState } from "react";

const UpdateModal = ({ inventoryId,loading,setInventoryModal,inventoryHandler }) => {
  const [inputs,setInputs]=useState({
      id:"",
      quantity:null
  })
  const handleSubmit = (e) => {
    e.preventDefault();
    if(!inputs.id || !inputs.quantity ){
      alert("all fields are required")
      return;
    }
    inventoryId.current.id=inputs.id
    inventoryId.current.quantity=inputs.quantity
    console.log(inventoryId)
    inventoryHandler()
  };

  return (
    <div
      className="fixed inset-0 flex justify-center items-center z-50 min-w-full min-h-full"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.8)" }}
    >
      <div className="bg-cyan-900 w-96 rounded-lg flex flex-col gap-4 p-6 shadow-lg">
        <h2 className="text-white text-xl font-semibold text-center">
          Update Inventory
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <label className="text-white text-sm">Enter Variant ID</label>
          <input
            value={inputs.id}
            onChange={(e) => setInputs((prev)=>({...prev,id:e.target.value}))}
            className="p-2 rounded text-white"
            placeholder="gid://shopify/ProductVariant/12345"
          />

          <label className="text-white text-sm">Set Available Units</label>
          <input
            type="number"
            value={inputs.quantity }
            onChange={(e) => setInputs((prev)=>({...prev,quantity: +e.target.value}))}
            className="p-2 rounded text-white"
            placeholder="e.g. 100"
            
          />

          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={()=>setInventoryModal(false)}
              className="px-3 py-1 bg-gray-500 text-white rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-3 py-1 bg-green-600 text-white rounded"

              disabled={loading}
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateModal;
