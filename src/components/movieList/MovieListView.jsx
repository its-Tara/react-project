import {Trash2 } from "lucide-react"

const MovieListView = ({movies , deleteMovie , setMovies} ) => {
    return (
        <>
            {/* جدول نمایش فیلم‌ها */}
            <div className="w-full md:w-1/2 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-md overflow-x-auto">
                <h2 className="text-xl font-bold mb-4 text-white text-right">لیست فیلم‌های شما</h2>
                <table className="w-full text-sm text-right border-collapse">
                    <thead>
                        <tr className="text-white text-center border-b border-white/20">
                            <th className="py-2 px-3">نام فیلم</th>
                            <th className="py-2 px-3">ژانر</th>
                            <th className="py-2 px-3">سال تولید</th>
                            <th className="py-2 px-3">وضعیت</th>
                            <th className="py-2 px-3">حذف</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            movies.map ((movie , index)=>
                                <tr className="hover:bg-white/10 transition text-center" key={index}>
                                    <td className="py-2 px-3">{movie.title}</td>
                                    <td className="py-2 px-3">{movie.genere}</td>
                                    <td className="py-2 px-3">{movie.date}</td>
                                    <td className="py-2 px-3">{movie.status == "notWatched" ? "ندیده ام" : "دیده ام"}</td>
                                    <td className="py-2 px-3 flex justify-center cursor-pointer"onClick={()=>deleteMovie(index)}><Trash2 /></td>
                                    
                                </tr>
                            )
                        }

                    </tbody>

                </table>
                <button
                    type="submit"
                    className="bg-red-800 text-white w-full py-2 px-6 mt-4 rounded-lg hover:bg-red-900 transition"
                    onClick={()=>setMovies([])}
                    >
                     پاک کردن همه
                </button>
            </div>
        </>
    )
}

export default MovieListView