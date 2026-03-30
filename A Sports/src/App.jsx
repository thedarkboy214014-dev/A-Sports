import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProductDetails from './components/ProductDetails';
import ProductGrid from './components/ProductGrid';
import CanvasContainer from './components/CanvasContainer';
import CreateAccountSection from './components/CreateAccountSection';
import Footer from './components/Footer';
import { AppProvider } from './context/AppContext';
import AuthModal from './components/AuthModal';
import CartSidebar from './components/CartSidebar';

function App() {
  return (
    <AppProvider>
      <div className="relative w-full overflow-hidden bg-darkBg text-white selection:bg-neonBlue selection:text-darkBg">
        {/* Modals & Overlays */}
        <AuthModal />
        <CartSidebar />

        {/* 3D Canvas Background */}
        <div className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none">
          <div className="w-full h-full pointer-events-auto">
            <CanvasContainer />
          </div>
        </div>

        {/* DOM Overlay */}
        <div className="relative z-10 w-full flex flex-col pt-24 px-6 sm:px-12 lg:px-24">
          <Navbar />
          <HeroSection />
          <ProductDetails />
          <ProductGrid />
          <CreateAccountSection />
          <Footer />
        </div>
      </div>
    </AppProvider>
  );
}

export default App;
