import axios from 'axios'
import ProductCard from "../components/product/ProductCard"
import FeaturesBar from "../components/home/FeaturesBar"
import ShopByCategory from "../components/home/ShopByCategory"
import Slider from '../components/home/Slider'
import { useEffect, useState } from 'react'
import { Link } from "react-router-dom"
import { useSelector } from 'react-redux'
import { RiArrowRightLine } from '@remixicon/react'

const Home = () => {
    let [Products, SetProducts] = useState([])
    let [Loading, SetLoading] = useState(true)
    let Mode = useSelector((state) => state.theme.Mode)

    useEffect(() => {
        const FetchProducts = async () => {
            try {
                let response = await axios.get('https://dummyjson.com/products?limit=5&sortBy=rating&order=desc')
                SetProducts(response.data.products)
            }
            catch (error) {
                console.log(error)
            }
            finally {
                SetLoading(false)
            }
        }
        FetchProducts()
    }, [])

    return (
        <div className={`min-h-screen w-full px-7 transition-colors duration-300 ${Mode === 'dark' ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'
            }`}>
            <Slider />
            <FeaturesBar />
            <div className="flex items-center justify-between">
                <h2 className={`mb-5 mt-7 text-2xl font-bold ${Mode === 'dark' ? 'text-white' : 'text-slate-900'
                    }`}>
                    Featured Products
                </h2>
                <Link to="/products" className="flex items-center gap-1 text-blue-500 hover:text-blue-700">
                    View All <RiArrowRightLine size={18} />
                </Link>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {Loading ? (
                    <p>Loading...</p>
                ) : (
                    Products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))
                )}
            </div>
            <ShopByCategory />
        </div>
    )
}

export default Home