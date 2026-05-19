import { Routes, Route } from 'react-router-dom'
import Layout from './Components/Layout/Layout.jsx';
import StartPage from './Components/Home/StartPage.jsx';
import ItemListContainer from './Components/ItemListContainer.jsx';
import ItemDetails from './Components/ItemDetails.jsx';
import Cart from './Components/Cart/Cart.jsx';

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
