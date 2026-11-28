
import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import MainHeader from './components/common/MainHeader'

const Home = lazy(() => import('./pages/HomePage'))
const Product = lazy(() => import('./pages/ProductPage'))
const ProductDetail = lazy(() => import('./pages/ProductDetail'))
const CartPage = lazy(() => import('./pages/CartPage'))
const NotFound = lazy(() => import('./pages/NotFoundPage'))
const About = lazy(() => import('./pages/AboutPage'))
const Contact = lazy(() => import('./pages/Contact'))
const LoginPage = lazy(() => import('./components/auth/Login'))
const SignupPage = lazy(() => import('./components/auth/Signup'))

const App = () => {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<MainHeader />}>
            <Route index element={<Home />} />
            <Route path="products" element={<Product />} />
            <Route path=":id" element={<ProductDetail />} />
            <Route path="category/:category" element={<Product />} />
            <Route path="search/:search" element={<Product />} />
            <Route path="cart" element={<CartPage />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
        </Routes>
      </Suspense>
    </div>
  )
}

export default App
