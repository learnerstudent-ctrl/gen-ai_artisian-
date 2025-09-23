import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import PackHolderPage from './components/PackHolderPage';
import ProductUploadPage from './components/ProductUploadPage';
import PhotoUploadPage from './components/PhotoUploadPage';
import ScrapingDetailPage from './components/ScrapingDetailPage';
import QuickScrapeModal from './components/QuickScrapeModal';
import StorytellingAssistantPage from './components/StorytellingAssistantPage';
import ContactUsPage from './components/ContactUsPage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import ServicesPage from './components/ServicesPage';
import PricingPage from './components/PricingPage';
import PaymentPage from './components/PaymentPage';
import PaymentConfirmationPage from './components/PaymentConfirmationPage';
import Header from './components/Header';
import ThemeToggle from './components/ThemeToggle';
import Navigation from './components/Navigation';
import FlipBubble from './components/FlipBubble';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Futuristic Animated Background */}
      <div className="animated-bg"></div>

      {/* Navigation Components */}
      <ThemeToggle />
      <Header />
      <Navigation />
      <FlipBubble />

      {/* Main Content */}
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/upload" element={
            <ProtectedRoute>
              <ProductUploadPage />
            </ProtectedRoute>
          } />
          <Route path="/photo-upload" element={
            <ProtectedRoute>
              <PhotoUploadPage />
            </ProtectedRoute>
          } />
          <Route path="/quick-scrape" element={
            <ProtectedRoute>
              <QuickScrapeModal />
            </ProtectedRoute>
          } />
          <Route path="/scraping-detail" element={
            <ProtectedRoute>
              <ScrapingDetailPage />
            </ProtectedRoute>
          } />
          <Route path="/storytelling" element={
            <ProtectedRoute>
              <StorytellingAssistantPage />
            </ProtectedRoute>
          } />
          <Route path="/packs" element={
            <ProtectedRoute>
              <PackHolderPage />
            </ProtectedRoute>
          } />
          <Route path="/contact" element={<ContactUsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/payment-confirmation" element={<PaymentConfirmationPage />} />
        </Routes>
      </main>

      {/* Futuristic Footer */}
      <footer className="footer-futuristic">
        <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h3 className="neon-text">🚀 Powered by AI & Innovation</h3>
          <p style={{ color: 'var(--text-secondary)', marginTop: '10px' }}>
            Experience the future of web scraping and content generation
          </p>
          <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <span className="gradient-text">⚡ Lightning Fast</span>
            <span className="gradient-text">🛡️ Secure & Reliable</span>
            <span className="gradient-text">🎯 AI-Powered</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
