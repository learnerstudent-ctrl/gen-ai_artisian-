import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const handleServiceAccess = (servicePath: string, serviceName: string, serviceId: number) => {
    navigate('/pricing', {
      state: {
        from: servicePath,
        serviceName: serviceName,
        serviceId: serviceId
      }
    });
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Futuristic Hero Section */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        background: 'var(--gradient-primary)',
        overflow: 'hidden'
      }}>
        {/* Animated Background Elements */}
        <div style={{
          position: 'absolute',
          top: '10%',
          left: '10%',
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          background: 'var(--primary-neon)',
          opacity: '0.1',
          animation: 'floating 6s ease-in-out infinite'
        }}></div>
        <div style={{
          position: 'absolute',
          top: '20%',
          right: '15%',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'var(--secondary-neon)',
          opacity: '0.1',
          animation: 'floating 8s ease-in-out infinite reverse'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '30%',
          left: '20%',
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: 'var(--accent-neon)',
          opacity: '0.1',
          animation: 'floating 7s ease-in-out infinite'
        }}></div>

        <div style={{ textAlign: 'center', zIndex: 2, maxWidth: '900px', padding: '0 20px' }}>
          <h1 className="neon-text" style={{ fontSize: '4rem', marginBottom: '20px', fontWeight: 'bold' }}>
            🚀 AI SCRAPING & CONTENT GENERATION
          </h1>
          <p style={{
            fontSize: '1.5rem',
            color: 'var(--text-secondary)',
            marginBottom: '40px',
            lineHeight: '1.6'
          }}>
            Experience the future of web automation with cutting-edge AI technology
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', marginBottom: '40px' }}>
            <Link to="/upload" className="btn-futuristic">
              <span style={{ marginRight: '10px' }}>⚡</span>
              Start Scraping
            </Link>
            <Link to="/storytelling" className="btn-futuristic">
              <span style={{ marginRight: '10px' }}>🤖</span>
              AI Content
            </Link>
            <Link to="/quick-scrape" className="btn-futuristic">
              <span style={{ marginRight: '10px' }}>⚡</span>
              Quick Demo
            </Link>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px',
            maxWidth: '800px',
            margin: '0 auto'
          }}>
            <div className="glass-card" style={{ padding: '20px', textAlign: 'center' }}>
              <div className="neon-text" style={{ fontSize: '2rem', marginBottom: '10px' }}>⚡</div>
              <h3 style={{ color: 'var(--text-primary)', marginBottom: '10px' }}>Lightning Fast</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                Process thousands of pages in seconds
              </p>
            </div>
            <div className="glass-card" style={{ padding: '20px', textAlign: 'center' }}>
              <div className="neon-text" style={{ fontSize: '2rem', marginBottom: '10px' }}>🛡️</div>
              <h3 style={{ color: 'var(--text-primary)', marginBottom: '10px' }}>Secure & Safe</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                Enterprise-grade security protocols
              </p>
            </div>
            <div className="glass-card" style={{ padding: '20px', textAlign: 'center' }}>
              <div className="neon-text" style={{ fontSize: '2rem', marginBottom: '10px' }}>🎯</div>
              <h3 style={{ color: 'var(--text-primary)', marginBottom: '10px' }}>AI-Powered</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                Advanced machine learning algorithms
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '100px 20px', background: 'var(--dark-bg)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 className="neon-text" style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '60px' }}>
            🚀 Revolutionary Features
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
            <div className="glass-card" style={{ padding: '30px' }}>
              <div className="neon-text" style={{ fontSize: '3rem', marginBottom: '20px' }}>🤖</div>
              <h3 style={{ color: 'var(--text-primary)', marginBottom: '15px', fontSize: '1.5rem' }}>
                AI-Powered Scraping
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                Advanced machine learning algorithms that can extract data from any website with human-like precision.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '30px' }}>
              <div className="neon-text" style={{ fontSize: '3rem', marginBottom: '20px' }}>⚡</div>
              <h3 style={{ color: 'var(--text-primary)', marginBottom: '15px', fontSize: '1.5rem' }}>
                Lightning Fast Processing
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                Process thousands of pages simultaneously with our distributed computing architecture.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '30px' }}>
              <div className="neon-text" style={{ fontSize: '3rem', marginBottom: '20px' }}>🛡️</div>
              <h3 style={{ color: 'var(--text-primary)', marginBottom: '15px', fontSize: '1.5rem' }}>
                Enterprise Security
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                Bank-level encryption and security protocols to protect your data and operations.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '30px' }}>
              <div className="neon-text" style={{ fontSize: '3rem', marginBottom: '20px' }}>📊</div>
              <h3 style={{ color: 'var(--text-primary)', marginBottom: '15px', fontSize: '1.5rem' }}>
                Real-time Analytics
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                Monitor your scraping operations with detailed analytics and performance metrics.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '30px' }}>
              <div className="neon-text" style={{ fontSize: '3rem', marginBottom: '20px' }}>🔧</div>
              <h3 style={{ color: 'var(--text-primary)', marginBottom: '15px', fontSize: '1.5rem' }}>
                Easy Integration
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                Simple API endpoints and comprehensive documentation for seamless integration.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '30px' }}>
              <div className="neon-text" style={{ fontSize: '3rem', marginBottom: '20px' }}>🎯</div>
              <h3 style={{ color: 'var(--text-primary)', marginBottom: '15px', fontSize: '1.5rem' }}>
                Smart Automation
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                Intelligent scheduling and automation features to optimize your workflow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section style={{
        padding: '100px 20px',
        background: 'var(--gradient-secondary)',
        textAlign: 'center'
      }}>
        <h2 className="neon-text" style={{ fontSize: '3rem', marginBottom: '30px' }}>
          Ready to Experience the Future?
        </h2>
        <p style={{
          fontSize: '1.3rem',
          color: 'var(--text-secondary)',
          marginBottom: '40px',
          maxWidth: '600px',
          margin: '0 auto 30px'
        }}>
          Join thousands of users who have revolutionized their workflow with our AI-powered platform.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
          <Link to="/signup" className="btn-futuristic" style={{ fontSize: '1.1rem', padding: '15px 40px' }}>
            🚀 Get Started Now
          </Link>
          <Link to="/services" className="btn-futuristic" style={{ fontSize: '1.1rem', padding: '15px 40px' }}>
            📋 View All Services
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
        <main className="flex-grow p-4 md:p-8 relative">
          <div className="max-w-6xl mx-auto">
            {/* About Us Section */}
            <section className="mb-16">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">About Artisan AI</h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                  We're on a mission to empower artisans and handmade creators worldwide by bridging the gap between traditional craftsmanship and modern digital commerce.
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <div className="p-6 bg-white/5 dark:bg-background-dark/50 rounded-xl border border-primary/20 backdrop-blur-lg">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary mb-4">
                    <span className="material-symbols-outlined text-3xl">handshake</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Our Mission</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    To democratize access to professional e-commerce tools for artisans, helping them compete in the digital marketplace while preserving the authenticity of handmade goods.
                  </p>
                </div>

                <div className="p-6 bg-white/5 dark:bg-background-dark/50 rounded-xl border border-primary/20 backdrop-blur-lg">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary mb-4">
                    <span className="material-symbols-outlined text-3xl">verified</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Why Trust Us</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Built by a team of former Etsy sellers and AI researchers who understand both the challenges of selling handmade goods and the power of artificial intelligence.
                  </p>
                </div>

                <div className="p-6 bg-white/5 dark:bg-background-dark/50 rounded-xl border border-primary/20 backdrop-blur-lg">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary mb-4">
                    <span className="material-symbols-outlined text-3xl">security</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Your Security</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    We prioritize your data security and privacy. All AI processing happens securely, and we never store your personal information or product data.
                  </p>
                </div>
              </div>
            </section>

            {/* Services Section */}
            <section className="mb-16">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Our Services</h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                  Comprehensive AI-powered solutions designed specifically for handmade sellers and artisans.
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <div className="p-6 bg-white/5 dark:bg-background-dark/50 rounded-xl border border-primary/20 backdrop-blur-lg">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary mb-4">
                    <span className="material-symbols-outlined text-3xl">document_scanner</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Smart Product Scraping</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Automatically extract product information from any online source, saving hours of manual data entry.
                  </p>
                  <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    <li>• Extract titles, descriptions, and prices</li>
                    <li>• Import product images automatically</li>
                    <li>• Support for multiple marketplaces</li>
                  </ul>
                </div>

                <div className="p-6 bg-white/5 dark:bg-background-dark/50 rounded-xl border border-primary/20 backdrop-blur-lg">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary mb-4">
                    <span className="material-symbols-outlined text-3xl">auto_awesome</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">AI Content Generation</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Create compelling product descriptions and marketing copy that tells your unique story.
                  </p>
                  <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    <li>• SEO-optimized product descriptions</li>
                    <li>• Social media content creation</li>
                    <li>• Multiple language support</li>
                  </ul>
                </div>

                <div className="p-6 bg-white/5 dark:bg-background-dark/50 rounded-xl border border-primary/20 backdrop-blur-lg">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary mb-4">
                    <span className="material-symbols-outlined text-3xl">photo_filter</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Visual Enhancement</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Professional-grade image editing and enhancement powered by advanced AI algorithms.
                  </p>
                  <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    <li>• Background removal</li>
                    <li>• Image quality enhancement</li>
                    <li>• Consistent styling across listings</li>
                  </ul>
                </div>

                <div className="p-6 bg-white/5 dark:bg-background-dark/50 rounded-xl border border-primary/20 backdrop-blur-lg">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary mb-4">
                    <span className="material-symbols-outlined text-3xl">inventory</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Product Bundle Management</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Create and manage product bundles to increase average order value and customer satisfaction.
                  </p>
                  <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    <li>• Bundle creation and pricing</li>
                    <li>• Cross-sell recommendations</li>
                    <li>• Inventory management</li>
                  </ul>
                </div>

                <div className="p-6 bg-white/5 dark:bg-background-dark/50 rounded-xl border border-primary/20 backdrop-blur-lg">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary mb-4">
                    <span className="material-symbols-outlined text-3xl">trending_up</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Market Intelligence</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Get insights into market trends and pricing strategies to optimize your sales performance.
                  </p>
                  <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    <li>• Competitor price analysis</li>
                    <li>• Trend identification</li>
                    <li>• Sales optimization tips</li>
                  </ul>
                </div>

                <div className="p-6 bg-white/5 dark:bg-background-dark/50 rounded-xl border border-primary/20 backdrop-blur-lg">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary mb-4">
                    <span className="material-symbols-outlined text-3xl">support</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">24/7 Support</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Get help whenever you need it with our comprehensive support system and community.
                  </p>
                  <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    <li>• Live chat support</li>
                    <li>• Community forums</li>
                    <li>• Video tutorials and guides</li>
                  </ul>
                </div>
              </div>

              {/* Direct Service Access */}
              <div className="mt-12 text-center">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Quick Access to Our Services</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <button
                    onClick={() => handleServiceAccess('/quick-scrape', 'Quick Scrape', 1)}
                    className="group p-4 bg-white/5 dark:bg-background-dark/50 rounded-xl border border-primary/20 hover:border-primary/40 transition-all duration-300 transform hover:scale-105"
                  >
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary/10 text-primary mb-3 mx-auto group-hover:bg-primary/20 transition-colors">
                      <span className="material-symbols-outlined text-xl">flash_on</span>
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Quick Scrape</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Instant data extraction</p>
                  </button>

                  <button
                    onClick={() => handleServiceAccess('/product-upload', 'Product Upload', 2)}
                    className="group p-4 bg-white/5 dark:bg-background-dark/50 rounded-xl border border-primary/20 hover:border-primary/40 transition-all duration-300 transform hover:scale-105"
                  >
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary/10 text-primary mb-3 mx-auto group-hover:bg-primary/20 transition-colors">
                      <span className="material-symbols-outlined text-xl">cloud_upload</span>
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Product Upload</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Seamless catalog management</p>
                  </button>

                  <button
                    onClick={() => handleServiceAccess('/storytelling', 'Storytelling Assistant', 5)}
                    className="group p-4 bg-white/5 dark:bg-background-dark/50 rounded-xl border border-primary/20 hover:border-primary/40 transition-all duration-300 transform hover:scale-105"
                  >
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary/10 text-primary mb-3 mx-auto group-hover:bg-primary/20 transition-colors">
                      <span className="material-symbols-outlined text-xl">auto_stories</span>
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Storytelling Assistant</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">AI-powered content creation</p>
                  </button>
                </div>
              </div>
            </section>

            {/* Problem We Solve Section */}
            <section className="mb-16">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Problems We Solve</h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                  We understand the unique challenges faced by handmade sellers and have built solutions specifically for you.
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                <div className="p-6 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-200 dark:border-red-800">
                  <h3 className="text-xl font-semibold text-red-900 dark:text-red-100 mb-3">Time-Consuming Manual Work</h3>
                  <p className="text-red-800 dark:text-red-200 mb-4">
                    Spending hours writing product descriptions, editing photos, and managing listings instead of creating beautiful handmade items.
                  </p>
                  <p className="text-sm text-red-700 dark:text-red-300 font-medium">
                    ✅ Our AI tools automate repetitive tasks, giving you back your creative time.
                  </p>
                </div>

                <div className="p-6 bg-orange-50 dark:bg-orange-900/20 rounded-xl border border-orange-200 dark:border-orange-800">
                  <h3 className="text-xl font-semibold text-orange-900 dark:text-orange-100 mb-3">Lack of Professional Presentation</h3>
                  <p className="text-orange-800 dark:text-orange-200 mb-4">
                    Handmade products deserve professional presentation, but most sellers lack the tools and expertise to compete with mass-produced items.
                  </p>
                  <p className="text-sm text-orange-700 dark:text-orange-300 font-medium">
                    ✅ Our AI-powered tools help you create professional listings that showcase your craftsmanship.
                  </p>
                </div>

                <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
                  <h3 className="text-xl font-semibold text-blue-900 dark:text-blue-100 mb-3">Limited Market Reach</h3>
                  <p className="text-blue-800 dark:text-blue-200 mb-4">
                    Struggling to reach customers beyond local markets or social media followers, missing out on global opportunities.
                  </p>
                  <p className="text-sm text-blue-700 dark:text-blue-300 font-medium">
                    ✅ Our platform helps you expand your reach and connect with customers worldwide.
                  </p>
                </div>

                <div className="p-6 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-800">
                  <h3 className="text-xl font-semibold text-green-900 dark:text-green-100 mb-3">Inconsistent Branding</h3>
                  <p className="text-green-800 dark:text-green-200 mb-4">
                    Difficulty maintaining consistent branding and messaging across multiple sales channels and platforms.
                  </p>
                  <p className="text-sm text-green-700 dark:text-green-300 font-medium">
                    ✅ Our tools ensure consistent, professional presentation across all your sales channels.
                  </p>
                </div>
              </div>
            </section>

            {/* Call to Action */}
            <section className="text-center bg-primary/10 dark:bg-primary/5 rounded-2xl p-8 md:p-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Ready to Transform Your Handmade Business?</h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
                Join thousands of artisans who are already using our AI-powered platform to grow their businesses and reach more customers.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/upload" className="w-full sm:w-auto flex items-center justify-center px-8 py-4 rounded-lg bg-primary text-white font-semibold shadow-lg hover:bg-primary/90 transition-colors">
                  <span className="material-symbols-outlined mr-2">rocket_launch</span>
                  Start Free Today
                </Link>
                <Link to="/quick-scrape" className="w-full sm:w-auto flex items-center justify-center px-8 py-4 rounded-lg bg-white/10 dark:bg-white/5 text-gray-900 dark:text-white font-semibold backdrop-blur-sm border border-white/20 hover:bg-white/20 dark:hover:bg-white/10 transition-colors">
                  <span className="material-symbols-outlined mr-2">play_arrow</span>
                  Try Demo
                </Link>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                No credit card required • 14-day free trial • Cancel anytime
              </p>
            </section>
          </div>
        </main>
        <footer className="glass mt-16 py-8 px-4 border-t border-white/10">
          <div className="max-w-6xl mx-auto">
            {/* Quick Links */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <Link to="/upload" className="group glass p-4 rounded-xl border border-primary/20 hover:border-primary/40 transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
                <div className="flex flex-col items-center text-center">
                  <span className="material-symbols-outlined text-2xl text-primary mb-2 group-hover:animate-bounce">upload</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300 group-hover:text-primary">Upload</span>
                </div>
              </Link>
              <Link to="/quick-scrape" className="group glass p-4 rounded-xl border border-primary/20 hover:border-primary/40 transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
                <div className="flex flex-col items-center text-center">
                  <span className="material-symbols-outlined text-2xl text-primary mb-2 group-hover:animate-bounce">document_scanner</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300 group-hover:text-primary">Scrape</span>
                </div>
              </Link>
              <Link to="/storytelling" className="group glass p-4 rounded-xl border border-primary/20 hover:border-primary/40 transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
                <div className="flex flex-col items-center text-center">
                  <span className="material-symbols-outlined text-2xl text-primary mb-2 group-hover:animate-bounce">auto_stories</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300 group-hover:text-primary">Stories</span>
                </div>
              </Link>
              <Link to="/contact" className="group glass p-4 rounded-xl border border-primary/20 hover:border-primary/40 transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
                <div className="flex flex-col items-center text-center">
                  <span className="material-symbols-outlined text-2xl text-primary mb-2 group-hover:animate-bounce">contact_mail</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300 group-hover:text-primary">Contact</span>
                </div>
              </Link>
            </div>

            <div className="text-center">
              <p className="text-gray-600 dark:text-gray-400 animate-fade-in mb-4">
                © 2024 Artisan AI. All rights reserved.
              </p>
              <div className="flex justify-center space-x-6">
                <button className="text-gray-500 hover:text-primary transition-colors transform hover:scale-110">
                  <span className="material-symbols-outlined">share</span>
                </button>
                <button className="text-gray-500 hover:text-primary transition-colors transform hover:scale-110">
                  <span className="material-symbols-outlined">info</span>
                </button>
                <button className="text-gray-500 hover:text-primary transition-colors transform hover:scale-110">
                  <span className="material-symbols-outlined">help</span>
                </button>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default HomePage;