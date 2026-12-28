import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { BiRupee } from "react-icons/bi";
import { FaShoppingCart } from "react-icons/fa";
import ProductViewModal from "./ProductViewModal";

const ProductCard =(
    {productId, productName, productImage, productDescription,
        productQuantity, productPrice, productDiscount, productSpecialPrice}) =>{
        
        const [openProductViewModal, setOpenProductViewModal] = useState(false);
        const btnLoader = false;
        const [selectedViewProduct, setSelectedViewProduct] = useState("");
        const isAvailable = productQuantity && Number(productQuantity) >0;
        const handleProductView = (product)=>{
            setSelectedViewProduct(product);
            setOpenProductViewModal(true)
        }

        return  (
            <div className="border rounded-xl shadow-xl 
             overflow-hidden transition-shadow duration-300 px-2 py-1 " >
               
                <div onClick={()=> {
                    handleProductView({
                        id: productId, productName, productDescription, productImage,
        productQuantity, productPrice, productDiscount, productSpecialPrice
                    })
                    // toast({productName}+ " is clicked")
                }} 
                className="w-full overflow-hidden aspect-3/2">
                    <img src={productImage} alt={productName} className="w-full h-full cursor-pointer transition-transform duration-200 transform hover:scale-105" />
                </div>
                <div className="p-2">
                    <h2 className="text-lg font-semibold mb-2 cursor-pointer min-h-10 max-h-10"
                      onClick={()=> {
                    handleProductView({
                        id: productId, productName, productDescription,productImage,
        productQuantity, productPrice, productDiscount, productSpecialPrice
                    })
                    // toast({productName}+ " is clicked")
                }} >
                        {productName.length>30 ? 
                        (productName.slice(0,30))+"...":
                        (productName)}
                    </h2>
                </div>
                <div className="min-h-15 max-h-15" onClick={()=> {
                    handleProductView({
                       id: productId, productName, productDescription,productImage,
        productQuantity, productPrice, productDiscount, productSpecialPrice
                    })
                    
                }} >
                    <h4 className="text-sm text-gray-600">
                        {productDescription?.length>40 ? 
                        (productDescription.slice(0,40))+"...":
                        (productDescription)}
                    </h4>
                </div>
            <div>
                {productSpecialPrice ? (
                    <div className="flex flex-col">
                        
                        <span className=" inline-flex text-gray-600 line-through">
                             <BiRupee className="text-sm mr-0.5"/>{Number(productPrice).toFixed(2)}
                        </span>
                        <span className="inline-flex text-xl font-bold text-slate-600 ">
                           <BiRupee className="text-2xl mr-1"/>{Number(productSpecialPrice).toFixed(2)}
                        </span>
                    </div>
                ) : (
                    <div className="flex flex-col">
                        <span className="inline-flex text-gray-600">
                            <BiRupee/> {productPrice}</span>
                        <span className="inline-flex text-xl font-bold text-slate-600 ">
                           <BiRupee/> {Number(productPrice).toFixed(2)}
                        </span>
                    </div>
                )}
            </div>

                <button onClick={()=>{}}
                    disabled={!isAvailable}
                    className={`inline-flex justify-center mt-auto rounded-xl border p-2 transition-transform duration-150 w-full ${
                        isAvailable
                        ? "cursor-pointer bg-yellow-400 hover:scale-[1.02] hover:bg-yellow-500"
                        : "cursor-not-allowed bg-gray-400 text-gray-700"
                    }`}>
                        <FaShoppingCart className="text-xl mr-1.5"/>
                        {isAvailable ? "Add to Cart" : "Stock Out"}
                </button>

                <ProductViewModal
                open={openProductViewModal}
                setOpen={setOpenProductViewModal}
                product={selectedViewProduct}
                isAvailable={isAvailable}
                />
                
            </div>
        )
}

export default ProductCard;