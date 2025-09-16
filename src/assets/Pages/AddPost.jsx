import axios from "axios";
import { useState } from "react";

export default function AddPost() {

    const [formData,setformData]=useState({
 
        
        title:"",
        content:"",
        aurthor:""
      })
      console.log(formData);
      
      
      
      const [image_url,setimage]=useState(null)
      console.log(image_url);
      
      const [imagePreview, setImagePreview] = useState(null);
      const [message, setMessage] = useState("");
      
      const handleChange = (e) => {
        setformData({ ...formData, [e.target.name]: e.target.value });
      };
      const handleImage=(e)=>{
        const file = e.target.files[0]
        if(file){
            setimage(file)
            setImagePreview(URL.createObjectURL(file))
        }
             
            
      }
    
     async function handlesubmit (e){
      e.preventDefault();

      const formDataToSend = new FormData();
    formDataToSend.append("title", formData.title);
    formDataToSend.append("content", formData.content);
    formDataToSend.append("aurthor", formData.aurthor);
    formDataToSend.append("files", image_url);
    
    try {
        const res = await axios.post("http://localhost:4000/posts/", formDataToSend, {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        });
    
        console.log("✅ Data saved successfully:", res.data);
        setMessage("Data submitted successfully!");
      } catch (error) {
        console.error("❌ Error sending data:", error);
        setMessage("Failed to send data.");
      }
    
    
       
    
    
      }
    return (
        <>
            <div className="mx-10 mt-10">
                <form action="" method="post"  onSubmit={handlesubmit}>
                    <fieldset className="w-full space-y-1 dark:text-gray-800">
                        <label htmlFor="files" className="block text-sm font-medium">Attachments</label>
                        <div className="flex">
                            <input type="file" name="files" id="files" className="px-8 py-12 border-2 border-dashed rounded-md dark:border-gray-300 dark:text-gray-600 dark:bg-gray-100 h-5 " onChange={handleImage} />
                        </div>
                    </fieldset>
                    {imagePreview &&(
                    <div className="w-[100vh] h-[40vh] mt-5 ">
                        <img src={imagePreview} alt="" className="w-full h-full rounded-lg" />
                    </div>
                    )}
                    <div className="flex justify-between w-[90vh]">
                        <div>
                            <div className="text-lg font-semibold pt-7">
                                <h1>Title:</h1>
                                <input type="text" name="title" value={formData.title} className="border border-solid rounded h-9 w-64 px-2" onChange={handleChange} />
                            </div>
                            <div className="text-lg font-semibold pt-10">
                                <h1>Author:</h1>
                                <input type="text" name="aurthor" value={formData.aurthor} className="border border-solid rounded h-9 w-64 px-2" onChange={handleChange}/>
                            </div>
                        </div>
                        <div>
                            <div className="text-lg font-semibold pt-5">
                                <h1>Content:</h1>
                                <textarea  id="" cols="30" rows="30" name="content" value={formData.content} className="border border-solid rounded h-20 w-64 px-2" onChange={handleChange}></textarea>
                            </div>
                            <div className="text-lg font-semibold pt-4">
                                <h1>Date:</h1>
                                <input type="date" name="date" className="border border-solid rounded h-9 w-64 px-2" />
                            </div>
                        </div>
                    </div>
                    <div>
                        <button>submit</button>
                    </div>
                </form>
            </div>
        </>
    )
}