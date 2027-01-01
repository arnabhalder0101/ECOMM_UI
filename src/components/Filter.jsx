import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../store/actions";

const Filter = () =>{
    // const categories = [
    //     {categoryId:1, categoryName:"Electronics"},
    //     {categoryId:2, categoryName:"Clothings"},
    //     {categoryId:3, categoryName:"Books"},
    //     {categoryId:4, categoryName:"Furniture"},
    //     {categoryId:5, categoryName:"Toys"},
    // ];

    const {categories} = useSelector((state) => state.categories );
    const dispatch = useDispatch();
    useEffect(()=>{
        dispatch(fetchCategories());
    }, [dispatch]);

    const [category, setCategory] = useState("ALL");

    const handleCategory = (event) => {
        setCategory(event.target.value);
    }

    return (
        <div className="flex lg:flex-row flex-col-reverse lg:justify-between items-center gap-4 my-4">
            {/* SEARCH BAR */}
            <div className="relative flex items-center 2xl:w-112.5 sm:w-105" >
                
                <input
                    text="text"
                    placeholder="Search Product"
                    className="border border-gray-400 rounded-md text-slate-800
                    font-semibold py-2 pl-10 pr-4 w-full 
                    focus:outline-none focus:ring-2 focus:ring-blue-300 "/>
                
                <FaSearch className="absolute left-3 text-slate-500"/>
            </div>


            <div className="flex sm:flex-row flex-col gap-4 items-center">
                <FormControl variant="outlined" size="small" className="min-w-36">
                    <InputLabel>Category</InputLabel>
                    <Select
                        labelId="select-category"
                        value={category}
                        onChange={handleCategory}
                        label="Category"
                    >
                        <MenuItem value="ALL">All</MenuItem>
                        {categories && categories.map((item) => (
                            <MenuItem value={item.categoryName} key={item.categoryId}>
                                {item.categoryName}</MenuItem>

                        ))}


                    </Select>
                    
                </FormControl>
            </div>
        </div>
    );

}

export default Filter;