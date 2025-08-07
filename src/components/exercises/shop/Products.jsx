
const Products = ({ productItem , productToCart }) => {
    return (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {productItem.map((product) => {
                    const { id, title, price, category, description, image } = product;
                    return (
                        <div key={id} className="bg-white/10 border border-white/20 backdrop-blur-lg p-4 rounded-xl shadow-md transition hover:scale-[1.02] hover:border-white/40">
                            <img
                                src={image}
                                alt="تصویر محصول"
                                className="w-full h-48 object-cover rounded-md mb-4"
                            />
                            <h2 className="text-lg font-bold mb-1 text-white">{title}</h2>

                            <div className="flex justify-between items-center text-sm text-white pt-8">
                                <span className="font-semibold">{price}</span>

                                <button className="bg-blue-500 text-white px-4 py-1 rounded-md text-sm hover:bg-blue-600 transition"
                                onClick={()=>productToCart(product)}>
                                    افزودن به سبد
                                </button>
                            </div>
                        </div>
                    )
                }

                )}

            </div>
        </>
    )
}

export default Products