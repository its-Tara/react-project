const ThirdSection = () => {
    return (
        <>
            <section className="w-full bg-dark py-16 px-6 text-textMain">
                <div className="max-w-5xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-10 text-accentBlue">
                        چرا دارم این پروژه رو می‌سازم؟
                    </h2>
                    <p className="text-graySoft max-w-2xl mx-auto leading-relaxed mb-12">
                        من هنوز تجربه حرفه‌ای با React ندارم، اما با اشتیاق دارم یادش می‌گیرم.
                        این پروژه برای تمرین منه، برای نشون دادن علاقه‌م به برنامه‌نویسی فرانت‌اند و یادگیری مداوم.
                        هر چیزی که اینجا می‌بینی، نتیجه‌ی تلاشیه که با پشتکار ساختم تا بتونم بیشتر یاد بگیرم و به سطح حرفه‌ای نزدیک‌تر بشم.
                    </p>

                    <div className="grid md:grid-cols-3 gap-6 text-right">
                        <div className="bg-white/5 backdrop-blur-md border border-accentBlue/20 rounded-xl p-6 shadow-md">
                            <h3 className="text-xl font-semibold mb-2 text-accentBlue">به چی علاقه دارم؟</h3>
                            <ul className="text-graySoft text-sm list-disc pr-4 space-y-1">
                                <li>ساخت رابط‌های کاربری تمیز و قابل استفاده</li>
                                <li>یادگیری تکنولوژی‌های مدرن فرانت‌اند</li>
                                <li>حل چالش‌های فنی و تجربه‌های تازه</li>
                            </ul>
                        </div>
                        <div className="bg-white/5 backdrop-blur-md border border-accentBlue/20 rounded-xl p-6 shadow-md">
                            <h3 className="text-xl font-semibold mb-2 text-accentBlue">مسیر یادگیری من</h3>
                            <ul className="text-graySoft text-sm list-disc pr-4 space-y-1">
                                <li>شروع با HTML و CSS</li>
                                <li>یادگیری JavaScript و مفاهیم پایه برنامه‌نویسی</li>
                                <li>تمرین با React برای ساخت پروژه‌های واقعی</li>
                            </ul>
                        </div>
                        <div className="bg-white/5 backdrop-blur-md border border-accentBlue/20 rounded-xl p-6 shadow-md">
                            <h3 className="text-xl font-semibold mb-2 text-accentBlue">ابزارهایی که استفاده کردم</h3>
                            <ul className="text-graySoft text-sm list-disc pr-4 space-y-1">
                                <li>React + Vite</li>
                                <li>TailwindCSS</li>
                                <li>Git & GitHub</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>


        </>
    )
}

export default ThirdSection