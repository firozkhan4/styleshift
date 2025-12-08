import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import NavigationBar from './components/NavigationBar';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom';
import UploadListingPage from './pages/UploadListingPage';
import ProductListingPage from './pages/ProductListingPage';
import ProductSection from './components/ProductSection';
import CartPage from './pages/CartPage';


function Layout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className=''>
        <NavigationBar />
        <Outlet />
        <Footer />
      </div>
    </div>
  );
}

function Home() {

  return (
    <main > {/* Adjust padding based on combined header height */}
      <Hero />
      <ProductSection />
    </main>
  )

}

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>

          <Route path='/login' element={<LoginPage />} />
          <Route path='/signup' element={<SignupPage />} />
          <Route path='/upload' element={<UploadListingPage />} />

          <Route path='/' element={<Layout />}>
            <Route index element={<Home />} />
            <Route path='/products' element={<ProductListingPage />} />
            <Route path='/cart' element={<CartPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
