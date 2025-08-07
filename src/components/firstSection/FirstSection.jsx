import myImg from "../../assets/newOne.png";

const FirstSection = () => {
  return (
    <section className="py-12 max-w-screen-xl mx-auto">
      <div className="container mx-auto px-6 flex flex-col-reverse md:flex-row items-center justify-between">
        {/* متن و تیتر */}
        <div className="md:w-1/2 text-right">
          <h1 className="text-5xl font-bold text-white mb-4">
            سلام! من <span className="text-purple-400">تارا</span> هستم
          </h1>
          <p className="text-gray-300 leading-relaxed text-lg">
            من توسعه‌دهنده‌ی فرانت‌اند هستم با تجربه در ساخت وب‌سایت‌های ریسپانسیو و مدرن با استفاده از React، WordPress و تکنولوژی‌های روز.
            این سایت رو ساختم تا تمرین‌هام، مسیر یادگیریم و مهارت‌هام رو با بقیه به اشتراک بذارم.
          </p>
        </div>

        {/* تصویر */}
        <div className="md:w-1/2 mb-8 md:mb-0 flex justify-center">
          <img
            src={myImg}
            alt="تصویر اصلی"
            className="w-100 h-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default FirstSection;
