
import axios from 'axios'
import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { RiArrowRightLine } from '@remixicon/react'
import ProductCard from "../components/product/ProductCard"
import FeaturesBar from "../components/home/FeaturesBar"
import ShopByCategory from "../components/home/ShopByCategory"
import Slider from '../components/home/Slider'

const Home = () => {
    const [Products, SetProducts] = useState([])
    const [Loading, SetLoading] = useState(true)
    const [Error, SetError] = useState(false)
    const ProductSection = useRef(null)
    const Mode = useSelector((state) => state.theme.Mode)

    useEffect(() => {
        const controller = new AbortController()
        let requested = false

        const FetchProducts = async () => {
            if (requested) return
            requested = true

            try {
                const response = await axios.get(
                    'https://dummyjson.com/products?limit=5&sortBy=rating&order=desc',
                    { signal: controller.signal }
                )
                SetProducts(response.data.products)
            }
            catch (error) {
                if (!axios.isCancel(error)) {
                    SetError(true)
                }
            }
            finally {
                if (!controller.signal.aborted) {
                    SetLoading(false)
                }
            }
        }

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                observer.disconnect()
                FetchProducts()
            }
        }, { rootMargin: '300px' })

        if (ProductSection.current) {
            observer.observe(ProductSection.current)
        }

        return () => {
            observer.disconnect()
            controller.abort()
        }
    }, [])

    return (
        <div className={`min-h-screen w-full px-7 transition-colors duration-300 ${Mode === 'dark' ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'}`}>
            <Slider />
            <FeaturesBar />

            <section ref={ProductSection}>
                <div className="flex items-center justify-between">
                    <h2 className="mb-5 mt-7 text-2xl font-bold">
                        Featured Products
                    </h2>
                    <Link to="/products" className="flex items-center gap-1 text-blue-500 hover:text-blue-700">
                        View All <RiArrowRightLine size={18} />
                    </Link>
                </div>

                <div className="mt-2 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    {Loading ? (
                        Array.from({ length: 5 }).map((_, index) => (
                            <div key={index} className="h-64 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800" />
                        ))
                    ) : Error ? (
                        <p className="col-span-full text-red-500">
                            Failed to load products.
                        </p>
                    ) : (
                        Products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))
                    )}
                </div>
            </section>

            <ShopByCategory />
        </div>
    )
}

export default Home
