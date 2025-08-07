import { ChevronRight, ChevronLeft } from "lucide-react";
import reviews from "./data";
import { useState } from "react";

const Exercise4 = () => {
    const [index, setIndex] = useState(0)
    const { name, avatar, comment } = reviews[index]
    console.log(index)
    const checkNumber = (number) => {
        if (number > reviews.length - 1) {
            return 0
        }
        if (number < 0) {
            return reviews.length - 1
        }
        return number
    }
    const nextSlide = () => {
        setIndex((index) => {
            let newIndex = index + 1
            return checkNumber(newIndex)
        }
        )
    }
    const prevSlide = () => {
        setIndex((index) => {
            let newIndex = index - 1
            return checkNumber(newIndex)
        }
        )
    }
    return (
        <section className="w-full  text-textMain mb-64">
            <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-md border border-white/10 rounded-xl shadow-md p-6 relative overflow-hidden">

                {/* Title */}
                <div className="text-center mb-6">
                    <h2 className="text-2xl md:text-3xl font-bold">{name}</h2>
                </div>

                {/* Image */}
                <div className="flex justify-center mb-6">
                    <img
                        src={avatar}
                        alt="تصویر اسلاید"
                        className="w-40 max-w-md rounded-lg shadow"
                    />
                </div>

                {/* Text */}
                <div className="text-center text-graySoft text-sm leading-relaxed px-4 mb-6">
                    <p>
                        {comment}
                    </p>
                </div>

                {/* Navigation Buttons */}
                {/* دکمه رفتن به قبلی → ChevronLeft */}
                <div className="absolute top-1/2 -translate-y-1/2 left-4">
                    <button onClick={prevSlide} className="bg-dark text-textMain p-2 rounded-full shadow hover:bg-slate-800 transition">
                        <ChevronLeft />
                    </button>
                </div>

                {/* دکمه رفتن به بعدی → ChevronRight */}
                <div className="absolute top-1/2 -translate-y-1/2 right-4">
                    <button onClick={nextSlide} className="bg-dark text-textMain p-2 rounded-full shadow hover:bg-slate-800 transition">
                        <ChevronRight />
                    </button>
                </div>

            </div>
        </section>
    );
};

export default Exercise4;
