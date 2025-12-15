import { useState } from 'react'
import '../index.css'

export default function SideBar() {
    const [category , SetCategory] = useState<string>('all')
    const [productName , SetProductName] = useState<string>('')
    const [available , SetAvailable] = useState<boolean>(false)
    
    return(
        <>
            <div className='flex flex-col gap-2.5 h-[250px] w-[170px] mt-10 mr-24'>
                <h2 className='font-extrabold text-3xl'>Filters</h2>
                <div className='flex flex-col'> 
                    category
                    <select name="All" id="" className='capitalize  border-2 border-transparent bg-gray-200' value={category} onChange={e => SetCategory(e.target.value)}>
                        <option value="all">all</option>
                        <option value="head set">head set</option>
                        <option value="makeup">makeup</option>
                        <option value="accessories">accessories</option>
                        <option value="clothes">clothes</option>
                        <option value="electronics">electronics</option>
                    </select>
                </div>
                <h3>Availability</h3>
                <div className='flex flex-row w-[120] gap-2'>
                    <input type="checkbox"  checked={available} onChange={e => SetAvailable(e.target.checked)}/>
                    available only
                </div>
                <input type="text" value={productName} onChange={e => SetProductName(e.target.value)}  placeholder='Search by name' className='w-[150px] h-[39px] bg-gray-200 border-transparent border-2 rounded-md pl-2'  />
            </div>
        </>
    )
}