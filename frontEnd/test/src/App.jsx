import { useState } from "react"
import WelcomeUser from "./WecomeUser"
import Users from "./Users";

 

function App() {
const [products, setProducts] = useState([])
const [form, setForm] = useState({id:'', name:'', price:'', category:''});
const [search, setsearch] = useState("")  

let addProduct = ()=>{
  if(!form.id || !form.name || !form.price || !form.category){
    alert('All Fields requried')
}

setProducts([...products,form]);
setForm({id:'', name:'', price:'', category:''})
}

const DleteProduct = (id) => setProducts(products.filter(p => p.id !== id));

const filterd = products.filter(p=> p.name.toLowerCase().includes(search.toLowerCase()))
  return (
    <>
    <h2 >Task-1</h2>
  <WelcomeUser />

  <div>

    <h2>products Management task-2</h2>

    <p>Total Products : {products.length}</p>
    <input type="text" placeholder="productID"  value={form.id} onChange={e=> setForm({...form, id:e.target.value})} />
     <input type="text" placeholder="productname"  value={form.name} onChange={e=> setForm({...form, name:e.target.value})} />

      <input type="text" placeholder="productPrice"  value={form.price} onChange={e=> setForm({...form, price:e.target.value})} />
     <input type="text" placeholder="Category"  value={form.category} onChange={e=> setForm({...form, category:e.target.value})} />


     <button onClick={addProduct}>Add product</button>

<input type="text" placeholder="Search..."  value={search} onChange={e => setsearch(e.target.value)}/>

<table border='1'>
  <thead>
    <tr>
      <th>ID</th>
<th>Name</th>
<th>price</th>
<th>Category</th>
      <th>Action</th>
      </tr>
  </thead>

  <tbody>
    {
      filterd.map(p =>
        <tr key={p.id}>
          <td>{p.id}</td>
          <td>{p.name}</td>
          <td>{p.price}</td>
          <td>{p.category}</td>
          <td><button onClick={()=> DleteProduct(p.id)}>DELETE</button></td>

        </tr>
      )
    }
  </tbody>
</table>


<h3>UsersData Task -3</h3>
<Users />

  </div>
    </>
  )
}

export default App
