import axios from 'axios'
import ProductCard from "../components/product/ProductCard"
import Sidebar from "../components/product/Sidebar"
import Pagination from "../components/product/Pagination"
import LoadingCart from "../components/cart/LoadingCart"
import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"
import { SetCurrentPage, SetLoading, SetProducts, SetTotalPage } from "../redux/slices/ProductSlices"
import { useParams } from "react-router-dom"
const ProductPage = () => {
  let dispatch = useDispatch()
  let { search, category } = useParams()
  let Mode = useSelector((state) => state.theme.Mode)

  let {
    Limit,
    CurrentPage,
    Products,
    Loading,
    TotalPage
  } = useSelector((state) => state.products)
  let skip = (CurrentPage - 1) * Limit
  const { sortBy, order } = useSelector(
    (state) => state.filter
  );

  useEffect(() => {
    const FetchProducts = async () => {
      try {
        dispatch(SetLoading(true));
        const Products = await axios.get(
          search
            ? `https://dummyjson.com/products/search?q=${(search).toLowerCase()}`
            : category ? `https://dummyjson.com/products/category/${category}` :
              "https://dummyjson.com/products",
          {
            params: {
              limit: Limit,
              skip: skip,
              ...(sortBy && { sortBy, order }),
            },
          }
        );
        window.scroll({
          top: 0,
          behavior: "smooth"
        })
        dispatch(SetProducts(Products.data.products));

        dispatch(
          SetTotalPage(
            Math.ceil(Products.data.total / Limit)
          )
        );
      } catch (error) {
        console.log(error);
      } finally {
        dispatch(SetLoading(false));
      }
    };

    FetchProducts();
  }, [Limit, skip, dispatch, category, sortBy, search, order]);

  return (
    <>
      <div className={`min-h-screen ${Mode === 'dark'
        ? 'bg-slate-950 text-white'
        : 'bg-slate-100 text-slate-900'
        }`}>
        <div className="flex px-4 gap-2.5 pt-4  ">
          <Sidebar />
          <div className="w-full grid grid-cols-4 gap-y-4 gap-3">
            {Loading
              ? Array.from({ length: 8 }).map((_, idx) => (
                <LoadingCart key={idx} />
              ))
              : Products.map((items) => (
                <ProductCard key={items.id} product={items} />
              ))
            }
          </div>
        </div>
        <Pagination
          CurrentPage={CurrentPage}
          TotalPage={TotalPage}
          onPageChange={(state) => {
            dispatch(SetCurrentPage(state))
          }}
        />
      </div>
    </>
  )
}
export default ProductPage