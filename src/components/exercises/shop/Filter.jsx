const Filters = (props) => {
    console.log(props)
    return (
        <>
            <div className=" p-6 rounded-xl mb-6">
                <h1 className="text-2xl font-bold mb-6">مرتب‌سازی بر اساس</h1>

                <div className="flex flex-col gap-6 md:flex-row md:justify-between items-start md:items-center">

                    <div>
                        <p className=" text-sm">تعداد محصولات: <span className="font-semibold">{props.count}</span></p>
                    </div>

                    <div className="flex flex-col md:flex-row gap-4 text-sm">
                        <label className="flex items-center gap-2">
                            <input
                                type="radio"
                                id="newProducts"
                                value="asc"
                                name="filterProducts"
                                className="accent-blue-600"
                                onChange={props.sortProducts}
                            />
                            محصولات جدیدتر
                        </label>
                        <label className="flex items-center gap-2">
                            <input
                                type="radio"
                                id="oldProducts"
                                value="desc"
                                name="filterProducts"
                                className="accent-blue-600"
                                onChange={props.sortProducts}
                            />
                            محصولات قدیمی‌تر
                        </label>
                    </div>


                    <div>
                        <select onChange={props.setBrand} value={props.brandFilter} className="border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                            <option value="" >همه</option>
                            <option value="samsung" >سامسونگ</option>
                            <option value="apple" >اپل</option>
                             <option value="asus" >ایسوس</option>
                        </select>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Filters;
