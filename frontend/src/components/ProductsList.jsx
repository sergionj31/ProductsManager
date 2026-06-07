import { useEffect, useState } from "react"
import { getAllProducts } from '../api/products.api.js'
import { ProductCard } from './ProductCard.jsx'

export function ProductsList() {

    const [products, setProducts] = useState([])

    useEffect(() => {
        async function loadProducts() {
            const res = await getAllProducts();
            setProducts(res.data)
        }
        loadProducts();
    }, []);

  return (
    <div>{products.map(product => (
        <ProductCard key={product.id} product={product}/>
    ))}</div>
  )
}
