import { Routes, Route } from 'react-router-dom'
import ItemListContainer from './assets/Components/ItemListContainer'
import Layout from './assets/Components/Layout/Layout'
import StartPage from './assets/Components/Home/StartPage'
import ItemDetails from './assets/Components/ItemDetails'
import Cart from './assets/Components/Cart/Cart'

function App() {
  return (
    <>
      <Layout>
        <Routes>
          <Route path='/' element={<StartPage />} />
          <Route path='/products' element={<ItemListContainer />} />
          <Route path='/product/:id' element={<ItemDetails/>} />
          <Route path='/cart' element={<Cart />} />
        </Routes>
      </Layout>
    </>
  )
}

export default App
