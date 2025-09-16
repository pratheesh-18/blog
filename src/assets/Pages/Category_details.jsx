import { useParams } from "react-router-dom";
import Head from "../../Component/Head";
import Header from "../../Component/Header";
import { useEffect, useState } from "react";
import axios from "axios";
import PostList from "../../Component/PostList";

export default function Category_page(){
    const {id}=useParams()
    const [category,setcategory]=useState([])
    const api =`http://localhost:4000/posts/category/${id}`
    useEffect(()=>{
        axios.get(api).then((res)=>{
            console.log(res.data);
            const postItems = res.data.results
            setcategory(postItems);
        })
    })
    return(
        <>
        <div>
           <Head/>
           <Header/>
           <div className="flex w-[198vh] justify-between flex-wrap mt-12 mx-10">
              {
                category.map((item)=>(
                    <PostList post={item}/>
                ))
              }
           </div>
        </div>
        </>
    )
}