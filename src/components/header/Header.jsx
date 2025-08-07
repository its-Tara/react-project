import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react"; // از lucide-react برای آیکن استفاده کن

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="max-w-screen-xl mx-auto bg-dark px-6 py-4 flex justify-between items-center mt-4">
      {/* آیکن همبرگر فقط در موبایل */}
      <div className="md:hidden text-white cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </div>

      {/* منو در دسکتاپ */}
      <ul className="hidden md:flex gap-6 text-white text-lg font-medium">
        <li><Link to="/" className="hover:text-accentBlue">صفحه اصلی</Link></li>
        <li><Link to="/about" className="hover:text-accentBlue">درباره من</Link></li>
        <li><Link to="/exercise" className="hover:text-accentBlue">تمرین‌ها</Link></li>
        <li><Link to="/exercise6" className="hover:text-accentBlue">گالری</Link></li>
        <li><Link to="/contactme" className="hover:text-accentBlue">ارتباط با من</Link></li>
        <li><Link to="/movie" className="hover:text-accentBlue">لیست فیلم ها</Link></li>
        <li><Link to="/shop" className="hover:text-accentBlue">فروشگاه</Link></li>


      </ul>

      {/* دکمه رزومه */}


      <a
        href="/resume.pdf"
        download
        className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition"
      >
        دانلود رزومه
      </a>


      {/* منوی موبایل */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-dark z-50 flex flex-col items-center gap-4 py-6 shadow-lg md:hidden">
          <Link to="/" onClick={() => setIsOpen(false)}>صفحه اصلی</Link>
          <Link to="/about" onClick={() => setIsOpen(false)}>درباره من</Link>
          <Link to="/exercise" onClick={() => setIsOpen(false)}>تمرین‌ها</Link>
          <Link to="/resume" onClick={() => setIsOpen(false)}>رزومه</Link>
        </div>
      )}
    </header>
  );
};

export default Header;
