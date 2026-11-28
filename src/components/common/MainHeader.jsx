
import { useEffect } from 'react'
import Header from './Header'
import { Outlet, useLocation } from 'react-router-dom'
import Footer from './Footer'
import { useDispatch } from "react-redux"
import { setAllCategory } from '../../redux/slices/CategorySlices'
import axios from 'axios'

const MainHeader = () => {
  let dispatch = useDispatch()
  let location = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }, [location.pathname])

  useEffect(() => {
    let FetchCategory = async () => {
      try {
        let Category = await axios.get("https://dummyjson.com/products/categories")
        dispatch(setAllCategory(Category.data))
      }
      catch (error) {
        console.log(error)
      }
    }
    FetchCategory()
  }, [dispatch])

  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
    </div>
  )
}

export default MainHeader
