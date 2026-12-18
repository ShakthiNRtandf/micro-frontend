import React, { Suspense, lazy } from 'react';

import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom';

import Navbar from './components/Navbar';

const CartsApp = lazy(() => import('carts/CartsApp'));
const ProductsApp = lazy(() => import('products/ProductsApp'));

function Home() {
  return <h1>Welcome to Home Page</h1>;
}

export default function App() {
  return (
    <BrowserRouter>
      <div>
        <Navbar />

        <main style={{ padding: '30px' }}>
          <Suspense fallback={<h2>Loading...</h2>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/carts/*" element={<CartsApp />} />
              <Route path="/products/*" element={<ProductsApp />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </BrowserRouter>
  );
}