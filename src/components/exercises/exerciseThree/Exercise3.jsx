
import { useState } from "react";
import data from "./data";

const Exercise3 = () => {
    const [count, setCount] = useState(0);
    const [text, setText] = useState([]);

    const clickHandle = (e) => {
        e.preventDefault();
        let amount = parseInt(count);
        console.log(count);
        setText(data.slice(0, amount));
        if (count <= 0) {
            amount = 1
        }
        if (count > 4) {
            amount = 4
        }
    }

    return (
        <>
            <section className="min-h-screen bg-dark text-white flex flex-col items-center  px-4">
                <form
                    onSubmit={clickHandle}
                    className="bg-glass p-6 rounded-xl shadow-lg w-full max-w-xl flex flex-col gap-4 border border-borderGlass">
                    <label htmlFor="total" className="text-lg font-semibold ">
                        تعداد پاراگراف را مشخص کنید:
                    </label>
                    <input type="number"
                        value={count}
                        name="total"
                        onChange={(e) => setCount(e.target.value)}
                        className="p-2 rounded border border-borderGlass bg-steel text-white focus:outline-none focus:ring-2 focus:ring-pink"
                    />
                    <button
                        type="submit"
                        className="bg-pink text-white py-2 rounded hover:bg-pink-600 transition"
                    >
                        بساز
                    </button>
                </form>

                <article className="mt-12 w-full max-w-2xl space-y-6 text-justify leading-loose">
                    {
                        text.map((item) => {
                            return <p className="bg-glass p-4 rounded-lg text-white shadow-md">{item}</p>
                        })
                    }
                </article>
            </section>
        </>
    );
};

export default Exercise3;
