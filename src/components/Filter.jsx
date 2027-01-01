import { Button, FormControl, IconButton, InputLabel, MenuItem, Select, Tooltip } from "@mui/material";
import { useEffect, useState } from "react";
import { FaArrowUp, FaSearch } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../store/actions";
import { MdClose, MdDelete } from "react-icons/md";
import toast from "react-hot-toast";
import { BiBold } from "react-icons/bi";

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
        toast.success("Category clicked");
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
                {/* CATEGORY SELECTION */}
                
                <FormControl variant="outlined" size="small"
                 className="text-slate-800 border-slate-700   ">
                    <InputLabel id="select-category">Category</InputLabel>
                    <Select
                        labelId="select-category"
                        value={category}
                        onChange={handleCategory}
                        label="Category"
                        className="min-w-70 text-slate-800 border-slate-600:"
                    >
                        <MenuItem value="ALL">All</MenuItem>
                        {categories && categories.map((item) => (
                            <MenuItem value={item.categoryName} key={item.categoryId}>
                                {item.categoryName}</MenuItem>

                        ))}
                    </Select>
                    
                </FormControl>

                {/* SORT BUTTON AND CLEAR FUNCTION */}
                <Tooltip title="SortBy">
                   <Button variant="contained" color="primary" className="flex items-center gap-2 h-10">
                        Sort By
                        
                        <FaArrowUp size={20}/>
                   </Button>
                </Tooltip>

                <button className="flex justify-center items-center gap-2 h-10 bg-rose-700 text-white w-30 rounded-md font-semibold duration-300 transition ease-in shadow-md focus:outline-none">
                        <span>
                        Clear
                        </span>
                        <MdClose size={25} className="font-semibold"/>
                </button>
            </div>
        </div>
    );

}

export default Filter;