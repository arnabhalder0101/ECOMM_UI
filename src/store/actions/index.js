import api from "../../api/api"

export const fetchProducts = (queryStringURL)=> async(dispatch)=>{
    try {
        dispatch({type:"IS_FETCHING"});

        const {data} = await api.get(`/public/product?${queryStringURL}`);
        dispatch({
            type: "FETCH_PRODUCTS",
            payload: data.content,
            pageNumber: data.pageNumber,
            pageSize:data.pageSize,
            totalElements: data.totalElements,
            totalPages:data.totalPages,
            lastPage:data.lastPage,
        });

        dispatch({type:"IS_SUCCESS"});
    } catch (error) {
        console.log(error);

        dispatch({
            type:"IS_ERROR",
            payload: error?.response?.data?.message || "Failed to fetch products",
        });
    }
}

export const fetchCategories = ()=> async(dispatch)=>{
    try {
        dispatch({type:"IS_FETCHING"});

        const {data} = await api.get(`/public/category`);
        dispatch({
            type: "FETCH_CATEGORY",
            payload: data.content,
            pageNumber: data.pageNumber,
            pageSize:data.pageSize,
            totalElements: data.totalElements,
            totalPages:data.totalPages,
            lastPage:data.lastPage,
        });

       dispatch({type:"IS_SUCCESS"});
    } catch (error) {
        console.log(error);

        dispatch({
            type:"IS_ERROR",
            payload: error?.response?.data?.message || "Failed to fetch CATEGORY",
        });
    }
}