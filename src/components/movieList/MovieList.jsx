import { useEffect, useState } from "react";
import MovieListView from "./MovieListView";

const MovieList = () => {

    const getDataFromLs = () =>{
        const data = localStorage.getItem('movies')
        if(data){
            return JSON.parse(data)
        }else{
            return[]
        }
    }

    const [movies , setMovies] = useState(getDataFromLs)
    const [title , setTitle] = useState('')
    const [genere , setGenere] = useState ('')
    const [date , setDate] = useState ('')
    const [status , setStatus] = useState ('')
    console.log(movies)

    const handleMovieList = (e) =>{
        e.preventDefault();
        let movie ={
            title,
            genere,
            date,
            status
        }
        setMovies([...movies , movie])
    }

    const deleteMovie = (number) =>{
        const filterMovies = movies.filter((element , index)=>{
            return index !== number;
        })
        setMovies(filterMovies)
    }

    useEffect(()=>{
        localStorage.setItem("movies" , JSON.stringify(movies))
    }, [movies])

    return (
        <section className="w-full min-h-screen px-4 py-12  text-white flex flex-col md:flex-row gap-8 justify-around items-start">

            {/* فرم ورود فیلم */}
            <div className="w-full md:w-1/2 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-md">
                <h2 className="text-xl font-bold mb-6 text-white text-right">نام فیلم مورد نظر خود را وارد کنید</h2>
                <form className="grid gap-4 text-right" onSubmit={handleMovieList}>
                    {/* نام فیلم */}
                    <div>
                        <label htmlFor="movieName" className="block mb-1">نام فیلم</label>
                        <input
                            type="text"
                            name="movieName"
                            className="w-full py-2 px-3 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accentBlue"
                            placeholder="مثلاً: Inception"
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>

                    {/* ژانر */}
                    <div>
                        <label htmlFor="genere" className="block mb-1">ژانر</label>
                        <input
                            type="text"
                            name="genere"
                            className="w-full py-2 px-3 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accentBlue"
                            placeholder="مثلاً: اکشن، درام"
                            onChange={(e) => setGenere(e.target.value)}
                        />
                    </div>

                    {/* سال تولید */}
                    <div>
                        <label htmlFor="date" className="block mb-1">سال تولید</label>
                        <input
                            type="text"
                            name="date"
                            className="w-full py-2 px-3 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accentBlue"
                            placeholder="مثلاً: 2020"
                            onChange={(e) => setDate(e.target.value)}
                        />
                    </div>

                    {/* وضعیت مشاهده */}
                    <div className="flex flex-col gap-2 text-sm text-right">
                        <label className="flex items-center gap-2">
                            <input 
                            type="radio"
                             name="status" 
                             id="notWatched" 
                             className="accent-accentBlue"
                             value="notWatched"
                             onChange={(e) =>setStatus(e.target.value)}
                            
                            />
                            هنوز این فیلم را ندیده‌ام
                        </label>
                        <label className="flex items-center gap-2">
                            <input
                             type="radio" 
                             name="status" 
                             id="watched" 
                             className="accent-accentBlue" 
                             value="watched"
                             onChange={(e) =>setStatus(e.target.value)}
                             />
                            این فیلم را دیده‌ام
                        </label>
                    </div>
                    <div className="text-center">
                        <button
                            type="submit"
                            className="bg-accentBlue text-white w-full py-2 px-6 rounded-lg hover:bg-accentBlue/80 transition"
                        >
                            اضافه کردن
                        </button>
                    </div>
                </form>
            </div>

            <MovieListView movies ={movies} deleteMovie={deleteMovie} setMovies={setMovies}/>

        </section>
    );
};

export default MovieList;
