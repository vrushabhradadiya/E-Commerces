
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {
    RiShoppingBag3Line,
    RiTruckLine,
    RiShieldCheckLine,
    RiCustomerService2Line,
    RiHeart3Line,
    RiArrowRightLine,
    RiStarFill
} from '@remixicon/react'

const About = () => {
    const Mode = useSelector((state) => state.theme.Mode)
    const Dark = Mode === 'dark'

    const Features = [
        {
            icon: RiShoppingBag3Line,
            title: "Quality Products",
            description: "Discover carefully selected products across different categories."
        },
        {
            icon: RiTruckLine,
            title: "Easy Shopping",
            description: "Enjoy a simple and convenient online shopping experience."
        },
        {
            icon: RiShieldCheckLine,
            title: "Secure Shopping",
            description: "Shop with confidence through a secure shopping experience."
        },
        {
            icon: RiCustomerService2Line,
            title: "Customer Support",
            description: "We aim to make your shopping experience smooth and helpful."
        }
    ]

    return (
        <div className={`w-full transition-colors duration-300 ${Dark ? 'bg-slate-950 text-white' : 'bg-white text-slate-800'}`}>

            <section className={`px-8 py-20 transition-colors duration-300 ${Dark ? 'bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900' : 'bg-gradient-to-r from-blue-50 via-white to-sky-100'}`}>
                <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
                    <div>
                        <span className={`rounded-full px-4 py-2 text-sm font-semibold ${Dark ? 'bg-blue-950 text-blue-400' : 'bg-blue-100 text-blue-600'}`}>
                            About ShopEase
                        </span>

                        <h1 className={`mt-6 text-4xl font-bold leading-tight md:text-6xl ${Dark ? 'text-white' : 'text-slate-900'}`}>
                            Making Shopping
                            <span className="text-blue-600"> Simple & Better</span>
                        </h1>

                        <p className={`mt-6 max-w-lg text-lg leading-8 ${Dark ? 'text-slate-300' : 'text-slate-600'}`}>
                            Welcome to ShopEase, your trusted destination for quality products,
                            amazing deals and a seamless shopping experience.
                        </p>

                        <Link to="/products" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-7 py-3.5 font-semibold text-white transition hover:bg-blue-700">
                            Explore Products <RiArrowRightLine size={20} />
                        </Link>
                    </div>

                    <div className="relative flex justify-center">
                        <img
                            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900"
                            alt="Online shopping"
                            className="h-[350px] w-full rounded-3xl object-cover shadow-xl"
                        />

                        <div className={`absolute -bottom-5 left-4 rounded-2xl p-5 shadow-lg sm:left-0 ${Dark ? 'bg-slate-800' : 'bg-white'}`}>
                            <div className="flex items-center gap-2 text-blue-600">
                                <RiStarFill size={20} />
                                <span className="font-bold">Shop with Confidence</span>
                            </div>
                            <p className={`mt-1 text-sm ${Dark ? 'text-slate-400' : 'text-slate-500'}`}>
                                Quality products, every time.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mx-auto grid max-w-7xl gap-12 px-8 py-20 lg:grid-cols-2">
                <div>
                    <span className="font-semibold uppercase tracking-wider text-blue-600">Our Story</span>

                    <h2 className={`mt-3 text-3xl font-bold md:text-4xl ${Dark ? 'text-white' : 'text-slate-900'}`}>
                        A Better Way to Shop Online
                    </h2>

                    <p className={`mt-6 leading-8 ${Dark ? 'text-slate-300' : 'text-slate-600'}`}>
                        ShopEase was created with one simple idea: online shopping
                        should be easy, enjoyable and accessible to everyone.
                    </p>

                    <p className={`mt-4 leading-8 ${Dark ? 'text-slate-300' : 'text-slate-600'}`}>
                        From the latest technology and fashion to everyday essentials,
                        we bring different categories together in one convenient place.
                        Our goal is to help customers discover products they love
                        without making shopping complicated.
                    </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div className={`rounded-2xl p-7 ${Dark ? 'bg-slate-800' : 'bg-blue-50'}`}>
                        <RiHeart3Line size={35} className="text-blue-600" />
                        <h3 className={`mt-5 text-xl font-bold ${Dark ? 'text-white' : 'text-slate-900'}`}>
                            Our Mission
                        </h3>
                        <p className={`mt-3 leading-7 ${Dark ? 'text-slate-300' : 'text-slate-600'}`}>
                            To make quality shopping simple, affordable and enjoyable
                            for everyone.
                        </p>
                    </div>

                    <div className={`rounded-2xl p-7 ${Dark ? 'bg-slate-800' : 'bg-sky-50'}`}>
                        <RiShoppingBag3Line size={35} className="text-blue-600" />
                        <h3 className={`mt-5 text-xl font-bold ${Dark ? 'text-white' : 'text-slate-900'}`}>
                            Our Vision
                        </h3>
                        <p className={`mt-3 leading-7 ${Dark ? 'text-slate-300' : 'text-slate-600'}`}>
                            To become a trusted destination for customers looking
                            for a better online shopping experience.
                        </p>
                    </div>
                </div>
            </section>

            <section className={`px-8 py-20 transition-colors duration-300 ${Dark ? 'bg-slate-900' : 'bg-slate-50'}`}>
                <div className="mx-auto max-w-7xl">
                    <div className="text-center">
                        <span className="font-semibold uppercase tracking-wider text-blue-600">Why ShopEase</span>

                        <h2 className={`mt-3 text-3xl font-bold md:text-4xl ${Dark ? 'text-white' : 'text-slate-900'}`}>
                            Why Choose Us?
                        </h2>

                        <p className={`mx-auto mt-4 max-w-xl ${Dark ? 'text-slate-400' : 'text-slate-500'}`}>
                            We focus on making every step of your shopping journey
                            convenient and enjoyable.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {Features.map((item, index) => {
                            let Icon = item.icon

                            return (
                                <div key={index} className={`rounded-2xl border p-7 text-center transition hover:-translate-y-1 hover:shadow-lg ${Dark ? 'border-slate-700 bg-slate-800' : 'border-slate-100 bg-white'}`}>
                                    <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl text-blue-600 ${Dark ? 'bg-slate-700' : 'bg-blue-50'}`}>
                                        <Icon size={32} />
                                    </div>

                                    <h3 className={`mt-5 text-lg font-bold ${Dark ? 'text-white' : 'text-slate-900'}`}>
                                        {item.title}
                                    </h3>

                                    <p className={`mt-3 text-sm leading-7 ${Dark ? 'text-slate-400' : 'text-slate-500'}`}>
                                        {item.description}
                                    </p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            <section className="px-8 py-20">
                <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-r from-blue-600 to-sky-500 px-8 py-14 text-center text-white">
                    <h2 className="text-3xl font-bold md:text-4xl">
                        Ready to Discover Something New?
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl leading-7 text-blue-50">
                        Explore our collection and find products that make
                        your everyday life better.
                    </p>

                    <Link to="/products" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 font-semibold text-blue-600 transition hover:bg-blue-50">
                        Start Shopping <RiArrowRightLine size={20} />
                    </Link>
                </div>
            </section>
        </div>
    )
}

export default About
