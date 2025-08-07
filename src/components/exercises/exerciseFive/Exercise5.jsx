import { useEffect, useState } from "react";

const Exercise5 = () => {
    const [scrollTop , setScrollTop] = useState(0);
    const onscroll =() =>{
        const winScroll = document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight
        const scrolled = (winScroll / height) * 100
        setScrollTop(scrolled)
    }
    useEffect(()=>{
        window.addEventListener('scroll' , onscroll)
    }, [])
    return (
      <>
        <div className="fixed top-0 left-0 w-full z-50">
          <div className="h-4 bg-gray-700">
            <div
              className="h-full bg-violet-600 rounded-full transition-all duration-500"
              style={{ width: `${scrollTop}%` }} // عرض نوار پیشرفت اینجا کنترل میشه
            ></div>
          </div>
        </div>
      </>
    );
  };
  
  export default Exercise5;
  