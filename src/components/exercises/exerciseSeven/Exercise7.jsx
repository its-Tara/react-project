
import { useState } from "react"
import Category from "./Category"
import ProductMenu from "./ProductMenu"
import Products from "./data"

const allCategory = ["همه" , ...new Set(Products.map((product)=> product.category))]

const Exercise7 = () =>{
    const [ProductItems  , setProducts] = useState(Products)
    const [categories , setCategories] = useState (allCategory)
    const filterProducts = (category) =>{
        if(category=== "همه"){
            setProducts(Products)
            return
        }

        const newProducts = Products.filter((product)=> product.category === category);
        setProducts(newProducts)
    }
    return(
        <>
            <section className="py-8 px-4 my-10 max-w-screen-xl mx-auto">
                <div>
                    <h2 className="text-3xl font-bold border-b-2 border-pink-600 inline-block pb-2">محصولات ما</h2>
                </div>
                <div>
                    <Category filterProducts={filterProducts} categories={categories}/>
                </div>
                <div>
                    <ProductMenu products={ProductItems}/>

                </div>
            </section>
        </>
    )
}

export default Exercise7