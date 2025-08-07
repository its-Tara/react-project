const Category = ({ filterProducts, categories }) => {
    return (
        <>
            <section className="py-8 px-4">
                <div className="flex justify-center">
                    {
                        categories.map((category , index) => {
                            return (
                                <button key={index} className="bg-accentBlue text-dark px-4 py-2 mx-4 rounded-xl hover:bg-sky-500 hover:text-white transition duration-300 text-sm md:text-base" onClick={() => filterProducts(category )}>{category}</button>

                            )
                        })
                    }
                </div>
            </section>
        </>
    )
}

export default Category;