import './App.css'
import { Routes, Route } from "react-router-dom";
import Layout from './components/Layout/Layout';
import ProductList from './components/ProductsList/ProductList';
import AddNewProduct from './components/AddNewProduct/AddNewProduct';
import { Provider } from 'react-redux';
import { store } from './redux/store/configureStore';
import OrderDetails from './components/Orders/OrderDetails';

function App() {
  return (
    <Provider store={store}>
      <div>
        <Layout>
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/addnewproduct" element={<AddNewProduct />} />
            <Route path="/order-details" element={<OrderDetails/>}/>
            <Route path="*" element={<h2>Page Not Found</h2>} />
          </Routes>
        </Layout>
      </div>
    </Provider>
  )
}

export default App