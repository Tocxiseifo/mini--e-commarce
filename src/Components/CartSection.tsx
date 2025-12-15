import { useState } from "react"

export default function CartSide() {
    const [total , setTotal] = useState<number>(0)
    function handleTotal() {
        setTotal(p => p + 1)
    }
    return(
        <>
            <div className="flex flex-col text-middle justify-center item-middle align-middle h-[350px] w-[250px] border-2 border-black rounded-[16px] ml-[265px]">
                <h1 className="text-gray-300 ml-[65px]">No Product Yet</h1>
                <h1 className="">Total:{total}$</h1>
                <button type="button" onClick={handleTotal} className=" mt-[120px] curser-pointer bg-blue-400 w-[120px] h-[35px] rounded-[6px] text-white ">CheckOut</button>
            </div>
        </>
    )
}