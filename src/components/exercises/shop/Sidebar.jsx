const SideBar = () => {
  return (
    <>
      <div className="p-6 bg-white/10 rounded-xl w-full">
       
        <div className="mb-6">
          <h1 className="text-xl font-bold text-white text-right">
            چند محصول در این سبد وجود دارد.
          </h1>
        </div>

       
        <div className="flex justify-between items-center border-b border-gray-200 pb-4 mb-4">
   
          <div className="flex flex-col items-center">
            <img
              src="/placeholder-image.png"
              alt="تصویر محصول"
              className="w-24 h-24 object-cover rounded-md bg-gray-200"
            />
            <h2 className="mt-2 text-sm text-white font-medium">نام محصول</h2>
          </div>

  
          <div className="text-right">
            <p className="text-white text-sm mb-2">قیمت محصول: ۱۲۳٬۰۰۰ تومان</p>
            <button className="bg-red-600 text-white px-4 py-1 rounded-md text-sm hover:bg-red-700 transition">
              حذف از سبد
            </button>
          </div>
        </div>

   
        <div className="text-right">
          <p className="text-lg font-semibold text-white">مجموع قیمت: ۲۵۰٬۰۰۰ تومان</p>
        </div>
      </div>
    </>
  );
};

export default SideBar;
