import axios from "axios";
import { useEffect, useState } from "react";
import Hamburger from "./Hamburger";


export default function Header() {

     const [categorydetails , setcategorydetails]=useState([])
     const categoryapi ='http://localhost:4000/category/'

     useEffect(() => {
        axios
          .get(categoryapi)
          .then((res) => {
            console.log(res.data);
            const category = res.data.results
            setcategorydetails(category);
          })
          .catch((err) => console.error("Error fetching posts:", err));
      }, []);
    return (
        <>
            <header className="p-3 dark:bg-neutral-950 dark:text-white relative">
                <div className="container flex justify-between h-10 mx-auto md:justify-center md:space-x-8">
                    <ul className="items-stretch hidden space-x-8 md:flex">
                    <li className="flex">
                                <a
                                    rel="noopener noreferrer"
                                    href="/"
                                    className="flex items-center px-6 -mb-1 hover:border-b-2 dark:border- focus:dark:text-sky-600 hover:dark:border-sky-600"
                                >
                                    Home
                                </a>
                            </li>
                        {categorydetails.map((item) => (
                            <li className="flex" >
                                <a
                                    rel="noopener noreferrer"
                                    href={`/category/${item.category_id}`}
                                    className="flex items-center px-6 -mb-1 hover:border-b-2 dark:border- focus:dark:text-sky-600 hover:dark:border-sky-600"
                                >
                                    {item.category_name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="absolute top-5 left-7 z-40 ">
                <Hamburger/>
            </div>
            </header>
           
        </>
    );
}
