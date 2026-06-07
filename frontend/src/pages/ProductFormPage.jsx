import { useEffect } from 'react';
import {get, useForm} from 'react-hook-form'
import { createProduct, deleteProduct, updateProduct, getProduct } from '../api/products.api'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast';

export function ProductsFormPage() {

  const {register, handleSubmit, formState: {errors}, setValue} = useForm();
  const navigate = useNavigate();
  const params = useParams();

  const onSubmit = handleSubmit(async data => {
    if (params.id) {
      await updateProduct(params.id, data)
      toast.success('Producto actualizado.', {
        position: "bottom-right",
        style: {
          background: "#101010",
          color: "#fff"
        }
      })
    } else {
      await createProduct(data);
      toast.success('Producto creado.', {
        position: "bottom-right",
        style: {
          background: "#101010",
          color: "#fff"
        }
      })
    }

    navigate("/products");
  });

  useEffect(() => {
    async function loadTask() {
      if (params.id) {
        const res = await getProduct(params.id)
        setValue('name', res.data.name)
        setValue('price', res.data.price)
        setValue('stock', res.data.stock)
      }
    }
    loadTask();
  }, []);

  return (
    <div>
        <form onSubmit={onSubmit}>
          <input type="text" placeholder="name" {...register("name", {required: true})}></input>
          {errors.name && <span>This field is required.</span>}
          <input type="number" step="0.01" placeholder="price" {...register("price", {required: true})}></input>
          {errors.price && <span>This field is required.</span>}
          <input type="number" placeholder="stock" {...register("stock", {required: true})}></input>
          {errors.stock && <span>This field is required.</span>}
          <button>Save</button>
        </form>

        {params.id && (
          <button 
            onClick={async () => {
              const accepted = window.confirm("Are you sure?")
              if (accepted) {
                await deleteProduct(params.id);
                toast.success('Producto eliminado.', {
                  position: "bottom-right",
                  style: {
                    background: "#101010",
                    color: "#fff"
                  }
                })
                navigate("/products");
              }
            }}
          >
            Delete</button>
        )}
    </div>
  )
}
