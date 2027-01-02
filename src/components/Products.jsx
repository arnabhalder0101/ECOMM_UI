import { FaExclamation, FaExclamationTriangle, FaTruckLoading } from "react-icons/fa";
import ProductCard from "./ProductCard";
import { AiOutlineLoading } from "react-icons/ai";
import { Toaster } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchProducts } from "../store/actions";
import Filter from "./Filter";
import useProductFilter from "./useProductFilter";
import Loader from "./Loader";

const Products =() => {

    const {products} = useSelector(
        (state)=> state.products,
    );
    const {errorMessage, isLoading} = useSelector(
        (state) => state.errors,
    )

    const dispatch = useDispatch();
    useProductFilter();

    // useEffect(() => {
    //     dispatch(fetchProducts());
    // }, [dispatch]);

    return (
        <div className="mt-4
        px-8
        w-full
        flex justify-center items-center ">
           <div>
                <Filter></Filter>
                {isLoading ? (
                    <div className="text-slate-700 text-lg 
                    font-medium ">
                        <Loader text={"Fetching Products..."}/>
                    </div>
                ): errorMessage ? (
                    <div className="flex justify-center items-center h-200px">
                        <FaExclamationTriangle className="text-slate-800 text-3xl mr-2"/>
                        <span className="text-slate-700 text-lg font-medium">{errorMessage}</span>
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