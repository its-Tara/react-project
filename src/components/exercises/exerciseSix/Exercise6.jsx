import { useState } from "react";
import { data } from "react-router-dom";

const Exercise6 = () => {
    const [value, setValue] = useState("");
    const [result , setResult]= useState('')

    const fetchImage =() =>{
        fetch(`https://api.unsplash.com/search/photos/?client_id=MPvof40LCENaPr7npJ32PJcXobyPt91Iuqq80SXJuTc&query=${value}`)
        .then(res=>res.json())
        .then(data => {setResult(data.results)})
    }
    

    return (
        <section className="w-full min-h-screen px-4">
            <div className=" w-full bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-xl shadow-lg space-y-6 text-white">

                {/* Input & Button */}
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        placeholder="عبارت مورد نظر را وارد کنید"
                        className="flex-grow p-2 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                        onClick={fetchImage}
                        className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition text-white"
                    >
                        جستجو
                    </button>
                </div>

                {/* Image */}
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {
                   result && result.map((item) => (
                    <img
                      key={item.id}
                      src={item.urls.small}
                      alt="نتیجه جستجو"
                      className="w-full h-60 object-cover rounded-md shadow"
                    />
                  ))
                  
                }
                    
                </div>
            </div>
        </section>
    );
};

export default Exercise6;
