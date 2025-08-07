const ProductMenu = ({ products }) => {

    return (
        <>
            <section className="py-8 px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {
                        products.map((product) => {
                            const { id, title, price, category, description, image } = product;
                            return (
                                <div key={id} className="bg-white/10 border border-white/20 backdrop-blur-lg p-4 rounded-xl shadow-md transition hover:scale-[1.02] hover:border-white/40">
                                    <img
                                        src={image}
                                        alt={title}
                                        className="w-full h-48 object-cover rounded-md mb-4"
                                    />
                                    <h2 className="text-lg font-bold mb-1 text-white">{title}</h2>
                                    <p className="text-sm text-white/70 mb-2">{description}</p>
                                    <div className="flex justify-between items-center text-sm text-white">
                                        <span className="font-semibold">{price.toLocaleString()} تومان</span>
                                        <span className="bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full text-xs">{category}</span>
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </section>

        </>
    )
}

export default ProductMenu;