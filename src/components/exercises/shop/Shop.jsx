import { useState } from "react"
import Filters from "./Filter"
import Products from "./Products"
import SideBar from "./Sidebar"
import ProductsItem from "./data"

const Shop = () => {
    const [productItem , setProductItem] = useState(ProductsItem)
    const [sort , setSort] = useState("asc")
    const sortProducts =(event) =>{
        setSort(event.target.value)
        if(sort === "asc"){
            setProductItem(ProductsItem.sort((a , b) => (a.id < b.id ? 1  : -1 )));
        }
        {/*با مقایسه ایدی ها یک به معنی جا به جا کردن و منفی یک به معنی جا به جا نشدن است */}
        if (sort === "desc"){
            setProductItem(ProductsItem.sort((a , b) => (a.id > b.id ? 1  : -1 )));
        }
    }
    const [brandFilter , setBrandFilter] = useState("")
    const setBrand =(event) =>{
        if(event.target.value === ""){
            setBrandFilter(event.target.value)
            setProductItem(ProductsItem)
        }else{
            setBrandFilter(event.target.value)
            setProductItem(ProductsItem.filter((product)=>product.brand.indexOf(event.target.value)>=0))
        }
    }

    const [cart , setCart] = useState([])
    const productToCart = (product) =>{
        setCart([...cart , {...product}])
        console.log(cart)
    }
    return (
        <>
            <section className="flex flex-row-reverse min-h-screen">
                {/* سایدبار (سمت راست) */}
                <div className="w-1/4 bg-white/10 text-white p-4">
                    <h2 className="text-lg font-bold mb-4"></h2>
                    <SideBar/>
                </div>

                {/* محتوای اصلی (سمت چپ) */}
                <div className="w-3/4  text-white p-6">
                    <Filters count={productItem.length} sortProducts={sortProducts} setBrand={setBrand} brandFilter={brandFilter}/>
                    <Products productItem={productItem} productToCart={productToCart}/>
                </div>
            </section>


        </>
    )
}

export default Shop