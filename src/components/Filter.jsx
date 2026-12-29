import { FormControl, InputLabel, Select } from "@mui/material";
import { useState } from "react";
import { FaSearch } from "react-icons/fa";

const Filter = () =>{
    const categories = [
        {categoryId:1, categoryname:"Electronics"},
        {categoryId:2, categoryname:"Clothings"},
        {categoryId:3, categoryname:"Books"},
        {categoryId:4, categoryname:"Furniture"},
        {categoryId:5, categoryname:"Toys"},
    ];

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


            {/* <div className="flex sm:flex-row flex-col gap-4 items-center">
                <FormControl variant="" size="small">
                    <InputLabel>Category</InputLabel>
                    <Select
                        labelId="select-category"
                        value={category}
                        onChange={handleCategory}
                        label="Category"
                    ></Select>
                </FormControl>
            </div> */}
        </div>
    );

}

export default Filter;