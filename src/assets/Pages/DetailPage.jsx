import { useParams } from "react-router-dom";
import Head from "../../Component/Head";
import Header from "../../Component/Header";
import axios from "axios";
import { useEffect, useState } from "react";
import { Eye, Heart, HeartCrack } from "lucide";
import { CiHeart } from "react-icons/ci";
import { FaEye, FaRegHeart } from "react-icons/fa";

export default function DetailPage() {
    const { id } = useParams()
    const [singlepost, setSinglePost] = useState([])
    const url = `http://localhost:4000/posts/singleposts/${id}`;
    const viewUrl =`http://localhost:4000/posts/updateviews/${id}`
    const updateUrl  =`http://localhost:4000/posts/updatelikes/${id}`

    useEffect(() => {
        axios
            .get(url)
            .then((res) => {
                console.log(res.data);
                const postItems = res.data.results[0]
                setSinglePost(postItems);
            })
            .catch((err) => console.error("Error fetching posts:", err));
    }, [url]);

    const [liked, setLiked] = useState(false)
    // const [views,setViews]=useState(0)

    useEffect(() => {
        const updateViews = async () => {
            
                const response = await axios.put(viewUrl);
                console.log("API Response:", response.data);
               
        };
        updateViews();
    }, [viewUrl]);

   async function UpdateLike(){
     
     const response = await axios.put(updateUrl);
     console.log("API Response:", response.data);
     setLiked(!liked)
     
    }
    return (
        <>
            <div>
                <Head />
                <Header />
                <div className="h-[85vh] relative">
                    <img src={`/${singlepost.image_url}`} alt="" className="px-3 w-full h-full bg-black brightness-50 " />
                    <h1 className="absolute top-64 left-[95vh] text-xl text-white">Author:{singlepost.aurthor}</h1>
                    <h1 className="absolute top-80 left-[58vh] text-5xl text-white w-[95vh] text-center tracking-wide leading-[10vh] font-bold">{singlepost.title}</h1>
                </div>
                <div className="flex justify-end space-x-1 mt-2">
                    <div
                        className={`w-8 h-8 flex items-center justify-center rounded-full cursor-pointer transition duration-300 ${liked ? 'bg-red-500' : 'bg-gray-500'
                            }`}
                        onClick={() =>UpdateLike( )}
                    >
                        <FaRegHeart size={20} className="text-white" />
                    </div>
                    <h1 className="text-xl ">{singlepost.post_like}</h1>
                    <div className="px-5 flex space-x-2">
                        <FaEye size={28} />
                        <h1 className="text-lg">{singlepost.views} Views</h1>
                    </div>
                </div>
                <span className="flex pt-3">
                    <span className="h-px flex-1 bg-gray-500"></span>
                </span>
                <p className="px-20 pt-10 text-base tracking-wider">{singlepost.content}</p>

            </div>
        </>
    )
}