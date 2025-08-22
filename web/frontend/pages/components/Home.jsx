import React, { useEffect, useState } from 'react'
import {Page, LegacyCard, DataTable} from '@shopify/polaris';
{/* <h1>hellgho</h1> */}
const Home = () => {
  const [data,setData]=useState([]);
  const fetchData = async()=>{
    try {
        const response = await fetch("/api/fetchLog");
        const result =await response.json();
        console.log(result)
        if(!result.success){
          alert(result.message);
          return <div>Cannot display data</div>
        }
        setData(result.data.map((ele)=>([ele.id,ele.origin,ele.shop,ele.access_token,JSON.stringify(ele.headers),ele.created_at])))
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(()=>{
    fetchData()
  },[])
  return (
        <Page title="Sales by product">
      <LegacyCard>
      <div style={{width:"800px"}}>

        <DataTable
          columnContentTypes={[
            'numeric', 'text', 'text', 'text', 'text', 'text'
          ]}
          headings={[
            'ID',
            'Origin',
            'Shop',
            'Access Token',
            'Headers',
            'Created At'
          ]}
          rows={data}
          increasedTableDensity
        />
                
      </div>
      </LegacyCard>
    </Page>
    
  )
}

export default Home