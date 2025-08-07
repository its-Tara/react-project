import { Link } from "react-router-dom";
import { LockKeyhole, FolderKey, NotebookPen } from "lucide-react";

const SecondSection = () => {
    return (
        <section className="w-full bg-gradient-to-r from-purple-800 to-indigo-900 py-12 px-6 my-10">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">پروژه‌های تمرینی من</h2>

                <div className="space-y-6">
                    {/* پروژه ۱ */}
                    <div className="flex text-right items-start gap-4 bg-white/5 border border-white/10 p-4 rounded-lg backdrop-blur-sm">
                        <div className="text-2xl"><LockKeyhole /></div>

                        <div>
                            <h3 className="text-xl font-semibold mb-1">نمایش/پنهان‌سازی رمز عبور</h3>
                            <p className="text-gray-400 text-sm">پروژه‌ای ساده برای نمایش یا مخفی‌کردن رمز عبور با استفاده از دکمه و آیکون، مناسب برای فرم‌های لاگین</p>

                        </div>
                    </div>

                    {/* پروژه ۲ */}
                    <div className="flex text-right items-start gap-4 bg-white/5 border border-white/10 p-4 rounded-lg backdrop-blur-sm">
                        <div className="text-2xl"><FolderKey /></div>
                        <div>
                            <h3 className="text-xl font-semibold mb-1">آکاردئون ساده</h3>
                            <p className="text-gray-400 text-sm">نمایش سوالات متداول یا اطلاعات مرحله‌ای در قالب آکاردئون</p>
                        </div>
                    </div>

                    {/* پروژه ۳ */}
                    <div className="flex items-start text-right gap-4 bg-white/5 border border-white/10 p-4 rounded-lg backdrop-blur-sm">
                        <div className="text-2xl"><NotebookPen /></div>
                        <div>
                            <h3 className="text-xl font-semibold mb-1">لورم ساز</h3>
                            <p className="text-gray-400 text-sm">تولید متن ساختگی برای تست طراحی و پر کردن فضا</p>
                        </div>
                    </div>
                </div>

                {/* دکمه */}
                <div className="text-center mt-10">
                    <a
                        href="/exercise"
                        className="inline-block bg-pink-600 hover:bg-pink-700 text-white font-medium py-2 px-6 rounded-full transition"
                    >
                        مشاهده همه تمرین‌ها
                    </a>
                </div>
            </div>
        </section>


    );
};

export default SecondSection;
