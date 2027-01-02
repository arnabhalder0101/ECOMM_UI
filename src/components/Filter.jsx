import { Button, FormControl, IconButton, InputLabel, MenuItem, Select, Tooltip } from "@mui/material";
import { useEffect, useState } from "react";
import { FaArrowDown, FaArrowUp, FaSearch } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../store/actions";
import { MdClose, MdDelete } from "react-icons/md";
import toast from "react-hot-toast";
import { BiBold } from "react-icons/bi";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

const Filter = () =>{
    
    const pageSizeList = [10, 20, 50, 100];
    
    const {categories} = useSelector((state) => state.categories );
    const dispatch = useDispatch();
    
    const [category, setCategory] = useState("ALL");
    const [sortOrder, setSortOrder] = useState("ASC");
    const [searchTerm, setSearchTerm] = useState("");
    const [pageSize, setPageSize] = useState(10);
    
    const [searchParams] = useSearchParams();
    const pathName = useLocation().pathname;
    const params = new URLSearchParams(searchParams);
    const navgate = useNavigate();
   
    const handleCategory = (event) => {
        const selectedCategory = event.target.value;
        if(selectedCategory === "ALL"){
            params.delete("category");
        }else{
            params.set("category", selectedCategory)
        }
        navgate(`${pathName}?${params}`);
      
        setCategory(event.target.value);
        toast.success(`${selectedCategory} Selected`);
    }

    const handlePageSize = (event) =>{
        const selectedSize = event.target.value;
        params.set("pageSize", selectedSize);

        navgate(`${pathName}?${params}`);

        setPageSize(event.target.value);
        toast.success(`${selectedSize} Selected`);
    }

    const toggleSortOrder = () => {
        setSortOrder((prevOrder) => {
            const newOrder = (prevOrder === "ASC")?"DESC":"ASC";

            //setSortOrder(newOrder);
            params.set("sortOrder", newOrder );
            navgate(`${pathName}?${params}`);

            return newOrder;
        });
    }
    const clearSearchFilters = () => {
        params.delete("category");
        params.delete("sortOrder");
        params.delete("keyword");
        params.delete("pageSize");
        navgate(`${pathName}?${params}`);
    }


    useEffect(()=>{
    
        dispatch(fetchCategories());
        
        }, 
        [dispatch ]
    );
    useEffect(() =>{
        const currentCategory = searchParams.get("category") || "ALL";
        const currentSortOrder = searchParams.get("sortOrder") || "ASC";
        const currentSearchTerm = searchParams.get("keyword") || "";
        const currentPageSize = searchParams.get("pageSize") || "10";
        setCategory(currentCategory);
        setSearchTerm(currentSearchTerm);
        setSortOrder(currentSortOrder);
        setPageSize(currentPageSize);
    }, [searchParams]);

    useEffect(() =>{
        const handler = setTimeout(() => {
            if(searchTerm){
                searchParams.set("keyword", searchTerm);
            }else{
                searchParams.delete("keyword");
            }
            navgate(`${pathName}?${searchParams.toString()}`)
        }, 700);
        return () => {
            clearTimeout(handler)
        }
    }, [searchParams, searchTerm, navgate, pathName]);

   


    return (
        <div className="flex lg:flex-row flex-col-reverse lg:justify-between items-center gap-4 my-4">
            {/* SEARCH BAR */}
            <div className="relative flex items-center 2xl:w-112.5 sm:w-105" >
                
                <input
                    text="text"
                    placeholder="Search Product"
                    className="border border-gray-400 rounded-md text-slate-800
                    font-semibold py-2 pl-10 pr-4 w-full 
                    focus:outline-none focus:ring-2 focus:ring-blue-300 "
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    />
                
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
                        className="min-w-40 text-slate-800 border-slate-600:"
                    >
                        <MenuItem value="ALL">All</MenuItem>
                        {categories && categories.map((item) => (
                            <MenuItem value={item.categoryName} key={item.categoryId}>
                                {item.categoryName}</MenuItem>

                        ))}
                    </Select>
                    
                </FormControl>

                <FormControl variant="outlined" size="small"
                 className="text-slate-800 border-slate-700   ">
                    <InputLabel id="select-Size">Page Size</InputLabel>
                    <Select
                        labelId="select-Size"
                        value={pageSize}
                        onChange={handlePageSize}
                        label="PageSize"
                        className="min-w-25 text-slate-800 border-slate-600:"
                    >
                        {pageSizeList && pageSizeList.map((item) => (
                            <MenuItem value={item} key={item}>
                                {item}
                            </MenuItem>

                        ))}
                    </Select>
                    
                </FormControl>

                {/* SORT BUTTON AND CLEAR FUNCTION */}
                <Tooltip title="SortOrder">
                   <Button variant="contained" color="primary" className="flex items-center gap-2 h-10"
                   onClick={toggleSortOrder}>
                        Sort Order
                        {sortOrder === "ASC"?
                            (<FaArrowUp size={20}/>):
                            (<FaArrowDown size={20}/>)
                        }
                        
                   </Button>
                </Tooltip>

                <button className="flex justify-center items-center gap-2 h-10 bg-rose-700 text-white w-30 rounded-md font-semibold duration-300 transition ease-in shadow-md focus:outline-none"
                onClick={clearSearchFilters}>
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