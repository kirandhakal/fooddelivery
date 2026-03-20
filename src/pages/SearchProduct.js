import React, { useCallback, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import summaryApi from '../common'
import SearchReasult from '../components/SearchReasult'


const SearchProduct = () => {
    const { search } = useLocation()
    const [data,setData] = useState([])
    const [loading,setLoading] = useState(false)

    const fetchProduct = useCallback(async()=>{
        setLoading(true)
        const response = await fetch(summaryApi.searchProduct.url + search)
        const dataResponse = await response.json()
        setLoading(false)

        setData(dataResponse?.data || [])
    },[search])

    useEffect(()=>{
        fetchProduct()
    },[fetchProduct])

  return (
    <div className='container mx-auto p-4'>
      {
        loading && (
          <p className='text-lg text-center'>Loading ...</p>
        )
      }
 
      <p className='text-lg font-semibold my-3'>Search Results : {data.length}</p>

      {
        data.length === 0 && !loading && (
           <p className='bg-white text-lg text-center p-4'>No Data Found....</p>
        )
      }


      {
        data.length !==0 && !loading && (
          <SearchReasult loading={ loading} data={data}/>
        )
      }

    </div>
  )
}

export default SearchProduct
