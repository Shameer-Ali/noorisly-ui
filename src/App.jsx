import './App.css'
import { Routes, Route } from "react-router-dom";
import Layout from './components/Layout/Layout';
import ProductList from './components/ProductsList/ProductList';
import AddNewProduct from './components/AddNewProduct/AddNewProduct';

function App() {
  return (
    <div>
      <Layout>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/addnewproduct" element={<AddNewProduct />} />
          <Route path="*" element={<h2>Page Not Found</h2>} />
        </Routes>
      </Layout>
    </div>
  )
}

export default App