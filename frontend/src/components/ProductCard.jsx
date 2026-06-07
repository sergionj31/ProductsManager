import { useNavigate } from "react-router-dom"

export function ProductCard({ product }) {
  const navigate = useNavigate()

  return (
    <div className="bg-black rounded-2xl max-w-max min-w-2/4 mb-3 px-8 py-6 flex justify-between cursor-pointer hover:bg transition-all duration-300 hover:border-emerald-500 hover:shadow-[0_0_30px_-5px_rgba(16,185,129,0.4)]"

    onClick={() => {
      navigate(`/products/${product.id}`)
    }}
    >
        <h1>{product.name}</h1>
        <p>{product.price}</p>
        <p>{product.stock}</p>
    </div>
  )
}
