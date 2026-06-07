import { Link } from 'react-router-dom'

function Navigation() {
  return (
    <div className='mb-5'>
      <Link to="/products"><h1 className="text-3xl mb-3">ProductsManager</h1></Link>
      <Link to="/products-create" className="text-xl">Create Product</Link>
    </div>
  )
}

export default Navigation