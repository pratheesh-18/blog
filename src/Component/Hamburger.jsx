import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";

export default function Hamburger() {
    const [open, setOpen] = useState(false);
  
    function toggle() {
      setOpen(!open);
    }
  
    return (
      <>
        <div >
          <button onClick={toggle}>{open?<IoClose size={28}/>:<GiHamburgerMenu size={28}/>}</button>
          <div className={`bg-white text-gray-700 border border-solid rounded w-56 h-10 ${open ? "block" : "hidden"}`}>
            <ul className="px-2 pt-1 text-lg">
              <li><a href="/addpost">Add Blog</a></li>
            </ul>
          </div>
        </div>
      </>
    );
  }
  