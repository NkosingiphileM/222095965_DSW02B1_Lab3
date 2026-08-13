
import { useEffect, useState } from 'react'
import './App.css'

function App() {
   const [products, setProducts] = useState([]);
   const [searchQuery, setSearchQuery] = useState(" ");
   const filteredProducts = products.filter((product) =>
  product.title.toLowerCase().includes(searchQuery.toLowerCase())

   
)
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)// no error

  useEffect(()=>{
    fetch('https://fakestoreapi.com/products')
      .then(res=>res.json())
      //.then(data =>console.log(data))
      .then(data=>{
        setProducts(data)  //to access the function(setProducts)
      // that updates product state
      setLoading(false)
       
      })
        //to access the function(setProducts)
      // that updates product state
      .catch(() => {
      setError("Products failed to load")// checked when changed the API url
      setLoading(false)
    })
  
  
  }, [] // ensure array runs once

 

)

  return (
    <>
      <h1>Product Catalog</h1> 
  <input className='search'
  type="text" placeholder="Search products..."value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}/*e is the event so e.target.value is the event that is
  typed in the input*//>
{
  loading ? (
    <p>Loading...</p>
  ) :  error ? (
  <p>{error}</p> 
  /*can use nested tenary like nested loops */
) : filteredProducts.length === 0 ? (
  <p className="message">No products found.</p>
) : (
  /* setProducts.map(product => ( */
  <div className="product-container">
    {filteredProducts.map((product) => (
      <div key={product.id} className="product">
        <h3>{product.title}</h3>
        <p>{product.price}</p>
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />
      </div>
    ))}
  </div>
)
}
{/*<input
  type="text" placeholder="Search products..."value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}//e is the event so e.target.value is the event that is
  //typed in the input
/>*/}
      
    
      
    </>

  )
}

export default App
