import { FaExclamation, FaExclamationTriangle, FaTruckLoading } from "react-icons/fa";
import ProductCard from "./ProductCard";
import { AiOutlineLoading } from "react-icons/ai";
import { Toaster } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchProducts } from "../store/actions";

const Products =() => {
    const isLoading = false;
    const errorMsg = "";
    // const products = [
    //     {
    //     productId: 652,
    //     productName: "Iphone Xs max",
    //     image: "https://placehold.co/600x400",
    //     description: "Experience the latest in mobile technology with advanced cameras, powerful processing, and an all-day battery.",
    //     quantity: 10,
    //     price: 1450.0,
    //     discount: 10.0,
    //     specialPrice: 0.0,
    //     },
    //     {
    //     productId: 654,
    //     productName: "MacBook Air M2s",
    //     image: "https://placehold.co/600x400",
    //     description: "Ultra-thin laptop with Apple's M2 chip, providing fast performance in a lightweight, portable design.",
    //     quantity: 20,
    //     price: 2550.0,
    //     discount: 20.0,
    //     specialPrice: 2040.0,
    //     },
    //     {
    //     productId: 655,
    //     productName: "MacBook Air M4s",
    //     image: "https://placehold.co/600x400",
    //     description: "Ultra-thin laptop with Apple's M4 chip, providing fast performance in a lightweight, portable design.",
    //     quantity: 0,
    //     price: 2550.0,
    //     discount: 20.0,
    //     specialPrice: 2040.0,
    //     },
    //     {
    //     productId: 654,
    //     productName: "MacBook Air M2s",
    //     image: "https://placehold.co/600x400",
    //     description: "Ultra-thin laptop with Apple's M2 chip, providing fast performance in a lightweight, portable design.",
    //     quantity: 0,
    //     price: 2550.0,
    //     discount: 20.0,
    //     specialPrice: 2040.0,
    //     },
    //     {
    //     productId: 654,
    //     productName: "MacBook Air M2s",
    //     image: "https://placehold.co/600x400",
    //     description: "Ultra-thin laptop with Apple's M2 chip, providing fast performance in a lightweight, portable design.",
    //     quantity: 10,
    //     price: 2550.0,
    //     discount: 20.0,
    //     specialPrice: 2040.0,
    //     },
    //     {
    //     productId: 654,
    //     productName: "MacBook Air M2s",
    //     image: "https://placehold.co/600x400",
    //     description: "Ultra-thin laptop with Apple's M2 chip, providing fast performance in a lightweight, portable design.",
    //     quantity: 0,
    //     price: 2550.0,
    //     discount: 20.0,
    //     specialPrice: 2040.0,
    //     },
    //     {
    //     productId: 654,
    //     productName: "MacBook Air M2s",
    //     image: "https://placehold.co/600x400",
    //     description: "Ultra-thin laptop with Apple's M2 chip, providing fast performance in a lightweight, portable design.",
    //     quantity: 0,
    //     price: 2550.0,
    //     discount: 20.0,
    //     specialPrice: 2040.0,
    //     },
    //     {
    //     productId: 654,
    //     productName: "MacBook Air M2s",
    //     image: "https://placehold.co/600x400",
    //     description: "Ultra-thin laptop with Apple's M2 chip, providing fast performance in a lightweight, portable design.",
    //     quantity: 0,
    //     price: 2550.0,
    //     discount: 20.0,
    //     specialPrice: 2040.0,
    //     },
    //     {
    //     productId: 654,
    //     productName: "MacBook Air M2s",
    //     image: "https://placehold.co/600x400",
    //     description: "Ultra-thin laptop with Apple's M2 chip, providing fast performance in a lightweight, portable design.",
    //     quantity: 0,
    //     price: 2550.0,
    //     discount: 20.0,
    //     specialPrice: 2040.0,
    //     },
    //     {
    //     productId: 654,
    //     productName: "MacBook Air M2s",
    //     image: "https://placehold.co/600x400",
    //     description: "Ultra-thin laptop with Apple's M2 chip, providing fast performance in a lightweight, portable design.",
    //     quantity: 0,
    //     price: 2550.0,
    //     discount: 20.0,
    //     specialPrice: 2040.0,
    //     },
    //     {
    //     productId: 654,
    //     productName: "MacBook Air M2s",
    //     image: "https://placehold.co/600x400",
    //     description: "Ultra-thin laptop with Apple's M2 chip, providing fast performance in a lightweight, portable design.",
    //     quantity: 0,
    //     price: 2550.0,
    //     discount: 20.0,
    //     specialPrice: 2040.0,
    //     }
    // ]

    const {products} = useSelector(
        (state)=> state.products,
    )

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    return (
        <div className="lg:px-14 sm:px-3 py-10 
        2xl:mx-auto 
        mx-auto
        w-[90%]
        flex justify-center items-center ">
           <div>
                {isLoading ? (
                    <div className="text-slate-700 text-lg font-medium">
                        
                        <span>Loading ...</span>
                    </div>
                ): errorMsg ? (
                    <div className="flex justify-center items-center h-200px">
                        <FaExclamationTriangle className="text-slate-800 text-3xl mr-2"/>
                        <span className="text-slate-700 text-lg font-medium">{errorMsg}</span>
                    </div>
                ):(
                    <div className="min-h-170">
                        <h2 className="flex  justify-center xl:text-5xl lg:text-4xl md:text-3xl sm:text-2xl font-bold text-slate-800 bg-amber-100 border rounded-xl px-3 py-2">Ecommerce Shop</h2>
                        <div className="pb-6 pt-4 grid 
                                        3xl:grid-cols-8
                                        2xl:grid-cols-6
                                        xl:grid-cols-4
                                        lg:grid-cols-3
                                        md:grid-cols-2
                                        sm:grid-cols-2  
                                        gap-y-6 gap-x-10 ">
                            {products && 
                            products.map(
                                (item, i) =>
                                <ProductCard key={i}{...item}></ProductCard>
                            )}
                        </div>
                    </div>
                )}
            </div> 
        </div>
    )
}

export default Products;