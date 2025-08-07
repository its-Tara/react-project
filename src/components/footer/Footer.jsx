const Footer = () => {
    return (
        <>
            <footer className="w-full bg-gradient-to-r from-purple-800 to-indigo-900  text-white py-10 px-6">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-sm">

                    {/* بخش معرفی */}
                    <div>
                        <h3 className="text-white text-lg font-semibold mb-3">درباره پروژه</h3>
                        <p className="leading-relaxed">
                            این پروژه برای یادگیری React و تمرین توسعه فرانت‌اند ساخته شده.
                            هدفم ساخت رابط‌های کاربری زیبا و کاربردی با استفاده از تکنولوژی‌های مدرن هست.
                        </p>
                    </div>

                    {/* لینک‌های مهم */}
                    <div>
                        <h3 className="text-white text-lg font-semibold mb-3">لینک‌ها</h3>
                        <ul className="space-y-2">
                            <li><a href="/about" className="hover:text-accentBlue transition">درباره من</a></li>
                            <li><a href="/exercise" className="hover:text-accentBlue transition">تمرین‌ها</a></li>
                            <li><a href="/resume" className="hover:text-accentBlue transition">رزومه</a></li>
                        </ul>
                    </div>

                    {/* راه‌های ارتباطی */}
                    <div>
                        <h3 className="text-white text-lg font-semibold mb-3">ارتباط با من</h3>
                        <ul className="space-y-2">
                            <li><a href="mailto:your@email.com" className="hover:text-accentBlue transition">📧 ایمیل: your@email.com</a></li>
                            <li><a href="https://github.com/yourusername" target="_blank" className="hover:text-accentBlue transition">💻 GitHub</a></li>
                            <li><a href="https://linkedin.com/in/yourusername" target="_blank" className="hover:text-accentBlue transition">🔗 LinkedIn</a></li>
                        </ul>
                    </div>

                </div>

                {/* کپی‌رایت */}
                <div className="mt-10 border-t border-white/10 pt-4 text-center text-xs text-gray-500">
                    © {new Date().getFullYear()} ساخته شده با ❤️ توسط تارا
                </div>
            </footer>


        </>
    )
}

export default Footer