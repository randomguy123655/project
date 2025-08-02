import React, { useState } from 'react';

// Header Component
export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <div className="bg-green-500 rounded-lg p-2">
              <span className="text-white font-bold text-xl">$</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#features" className="text-gray-700 hover:text-gray-900 font-medium">Features</a>
            <a href="#security" className="text-gray-700 hover:text-gray-900 font-medium">Security</a>
            <a href="#support" className="text-gray-700 hover:text-gray-900 font-medium">Support</a>
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-700 hover:text-gray-900 font-medium px-4 py-2">
              Login
            </button>
            <button className="bg-green-500 hover:bg-green-600 text-white font-medium px-6 py-2 rounded-full transition-colors">
              Sign up →
            </button>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span className={`bg-gray-700 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'}`}></span>
              <span className={`bg-gray-700 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`bg-gray-700 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t">
              <a href="#features" className="block px-3 py-2 text-gray-700 hover:text-gray-900">Features</a>
              <a href="#security" className="block px-3 py-2 text-gray-700 hover:text-gray-900">Security</a>
              <a href="#support" className="block px-3 py-2 text-gray-700 hover:text-gray-900">Support</a>
              <div className="flex space-x-4 px-3 py-2">
                <button className="text-gray-700 hover:text-gray-900 font-medium">Login</button>
                <button className="bg-green-500 hover:bg-green-600 text-white font-medium px-4 py-1 rounded-full">Sign up →</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

// Hero Section Component
export const HeroSection = () => {
  return (
    <section className="relative bg-black text-white overflow-hidden min-h-screen flex items-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1555865989-29b287162266?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwzfHxkaWdpdGFsJTIwcGF5bWVudHxlbnwwfHx8Z3JlZW58MTc1NDE0NTExNnww&ixlib=rb-4.1.0&q=85')`
        }}
      ></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Control your cash
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
              Bank without all the fees—send, spend, and grow your money the way you want.*
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-green-500 hover:bg-green-600 text-black font-bold text-lg px-8 py-4 rounded-full transition-colors">
                Get started
              </button>
              <button className="border border-white text-white hover:bg-white hover:text-black font-bold text-lg px-8 py-4 rounded-full transition-colors">
                Learn more
              </button>
            </div>
          </div>

          {/* Right Content - Phone Mockup */}
          <div className="relative lg:ml-auto">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1617518016627-d73dd26e8ab0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHw0fHxkaWdpdGFsJTIwcGF5bWVudHxlbnwwfHx8Z3JlZW58MTc1NDE0NTExNnww&ixlib=rb-4.1.0&q=85"
                alt="Cash App Interface"
                className="w-80 h-auto mx-auto transform hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Features Section Component
export const FeaturesSection = () => {
  const features = [
    {
      title: "Send & Receive",
      description: "Send money to friends and family instantly with just their $Cashtag or phone number.",
      image: "https://images.unsplash.com/photo-1599950753725-ea5d8aba0d29?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwyfHxkaWdpdGFsJTIwcGF5bWVudHxlbnwwfHx8Z3JlZW58MTc1NDE0NTExNnww&ixlib=rb-4.1.0&q=85"
    },
    {
      title: "Cash Card",
      description: "Get a free debit card that lets you spend your Cash App balance anywhere Visa is accepted.",
      image: "https://images.pexels.com/photos/9784235/pexels-photo-9784235.jpeg"
    },
    {
      title: "Investing",
      description: "Buy and sell Bitcoin and stocks with as little as $1. No minimums or maintenance fees.",
      image: "https://images.pexels.com/photos/9784242/pexels-photo-9784242.jpeg"
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Everything you need to manage your money
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Cash App is the easiest way to send, spend, save, and invest your money.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <img 
                src={feature.image} 
                alt={feature.title}
                className="w-full h-48 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Security Section Component
export const SecuritySection = () => {
  return (
    <section id="security" className="py-20 bg-green-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Your money is protected
            </h2>
            <p className="text-xl mb-8 opacity-90">
              We use cutting-edge encryption and fraud detection to keep your money safe and secure.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center">
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center mr-4">
                  <span className="text-green-500 font-bold">✓</span>
                </div>
                <span className="text-lg">Bank-level security</span>
              </li>
              <li className="flex items-center">
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center mr-4">
                  <span className="text-green-500 font-bold">✓</span>
                </div>
                <span className="text-lg">FDIC-insured deposits</span>
              </li>
              <li className="flex items-center">
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center mr-4">
                  <span className="text-green-500 font-bold">✓</span>
                </div>
                <span className="text-lg">Real-time fraud monitoring</span>
              </li>
            </ul>
          </div>
          <div className="lg:pl-8">
            <img 
              src="https://images.unsplash.com/photo-1588858865445-03381e156752?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHxtb2JpbGUlMjBiYW5raW5nfGVufDB8fHxncmVlbnwxNzU0MTQ1MTIxfDA&ixlib=rb-4.1.0&q=85"
              alt="Security features"
              className="w-full h-96 object-cover rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

// Download Section Component
export const DownloadSection = () => {
  return (
    <section className="py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Download Cash App
        </h2>
        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
          Get the app that makes money simple. Available on iOS and Android.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* QR Code */}
          <div className="md:col-span-1">
            <div className="bg-green-500 rounded-2xl p-8 mx-auto w-fit">
              <div className="w-48 h-48 bg-black rounded-lg flex items-center justify-center relative">
                <div className="absolute inset-4 grid grid-cols-8 grid-rows-8 gap-1">
                  {[...Array(64)].map((_, i) => (
                    <div key={i} className={`${Math.random() > 0.5 ? 'bg-green-500' : 'bg-transparent'} rounded-sm`}></div>
                  ))}
                </div>
                <div className="absolute top-2 left-2 w-8 h-8 border-2 border-green-500"></div>
                <div className="absolute top-2 right-2 w-8 h-8 border-2 border-green-500"></div>
                <div className="absolute bottom-2 left-2 w-8 h-8 border-2 border-green-500"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-green-500 rounded-lg p-2">
                    <span className="text-black font-bold text-xl">$</span>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-gray-300 mt-4">Scan to download</p>
          </div>
          
          {/* Download Buttons */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-black font-semibold px-8 py-4 rounded-lg flex items-center space-x-4 hover:bg-gray-100 transition-colors">
                <div className="text-2xl">📱</div>
                <div className="text-left">
                  <div className="text-sm">Download on the</div>
                  <div className="text-lg font-bold">App Store</div>
                </div>
              </button>
              <button className="bg-white text-black font-semibold px-8 py-4 rounded-lg flex items-center space-x-4 hover:bg-gray-100 transition-colors">
                <div className="text-2xl">🤖</div>
                <div className="text-left">
                  <div className="text-sm">Get it on</div>
                  <div className="text-lg font-bold">Google Play</div>
                </div>
              </button>
            </div>
            
            <div className="text-gray-400">
              <p>Cash App is available for iOS and Android devices</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer Component
export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="bg-green-500 rounded-lg p-2 mr-3">
                <span className="text-white font-bold text-xl">$</span>
              </div>
              <span className="text-2xl font-bold">Cash App</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              The easiest way to send, spend, save, and invest your money. 
              Join millions who trust Cash App for their financial needs.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 cursor-pointer transition-colors">
                <span className="text-lg">📱</span>
              </div>
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 cursor-pointer transition-colors">
                <span className="text-lg">🐦</span>
              </div>
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 cursor-pointer transition-colors">
                <span className="text-lg">📘</span>
              </div>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Product</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Send Money</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Cash Card</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Investing</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Banking</a></li>
            </ul>
          </div>
          
          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Security</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy</a></li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400">© 2024 Cash App. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Licenses</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Mobile App Interface Component (for demonstration)
export const MobileAppDemo = () => {
  const [balance, setBalance] = useState(1250.43);
  const [showSendMoney, setShowSendMoney] = useState(false);
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');

  const recentTransactions = [
    { name: "Sarah Johnson", amount: -25.00, type: "sent", time: "2m ago" },
    { name: "Mike Chen", amount: +50.00, type: "received", time: "1h ago" },
    { name: "Coffee Shop", amount: -12.45, type: "spent", time: "3h ago" },
    { name: "Alex Rodriguez", amount: +100.00, type: "received", time: "1d ago" }
  ];

  const handleSendMoney = () => {
    if (recipient && amount) {
      const newAmount = parseFloat(amount);
      setBalance(prev => prev - newAmount);
      setShowSendMoney(false);
      setRecipient('');
      setAmount('');
    }
  };

  return (
    <div className="bg-gray-100 py-20">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Try the App Experience</h2>
          <p className="text-xl text-gray-600">Interactive demo of the Cash App interface</p>
        </div>

        <div className="bg-black rounded-3xl p-8 max-w-sm mx-auto shadow-2xl">
          {/* Phone Frame */}
          <div className="bg-white rounded-2xl overflow-hidden">
            {/* Status Bar */}
            <div className="bg-black text-white px-4 py-2 flex justify-between items-center text-sm">
              <span>9:41</span>
              <div className="flex space-x-1">
                <div className="w-4 h-2 bg-white rounded-sm"></div>
                <div className="w-4 h-2 bg-white rounded-sm"></div>
                <div className="w-4 h-2 bg-white rounded-sm"></div>
              </div>
            </div>

            {!showSendMoney ? (
              /* Main App Interface */
              <div className="p-6">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                  <div className="bg-green-500 rounded-full p-2">
                    <span className="text-white font-bold text-lg">$</span>
                  </div>
                  <div className="text-center">
                    <div className="text-gray-500 text-sm">Cash App Balance</div>
                    <div className="text-2xl font-bold">${balance.toFixed(2)}</div>
                  </div>
                  <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <button 
                    onClick={() => setShowSendMoney(true)}
                    className="bg-green-500 text-white font-semibold py-4 rounded-xl hover:bg-green-600 transition-colors"
                  >
                    Send
                  </button>
                  <button className="bg-gray-100 text-gray-700 font-semibold py-4 rounded-xl hover:bg-gray-200 transition-colors">
                    Request
                  </button>
                </div>

                {/* Recent Transactions */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    {recentTransactions.map((transaction, index) => (
                      <div key={index} className="flex justify-between items-center py-2">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-gray-200 rounded-full mr-3"></div>
                          <div>
                            <div className="font-medium text-sm">{transaction.name}</div>
                            <div className="text-gray-500 text-xs">{transaction.time}</div>
                          </div>
                        </div>
                        <div className={`font-semibold ${transaction.amount > 0 ? 'text-green-600' : 'text-gray-900'}`}>
                          {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* Send Money Interface */
              <div className="p-6">
                <div className="flex justify-between items-center mb-8">
                  <button 
                    onClick={() => setShowSendMoney(false)}
                    className="text-green-500 font-medium"
                  >
                    ← Back
                  </button>
                  <h2 className="text-lg font-semibold">Send Money</h2>
                  <div></div>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
                    <input 
                      type="text"
                      placeholder="Enter $Cashtag, phone, or email"
                      value={recipient}
                      onChange={(e) => setRecipient(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
                    <div className="relative">
                      <span className="absolute left-3 top-3 text-gray-500 text-lg">$</span>
                      <input 
                        type="number"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full pl-8 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                      />
                    </div>
                  </div>

                  <button 
                    onClick={handleSendMoney}
                    disabled={!recipient || !amount}
                    className="w-full bg-green-500 text-white font-semibold py-4 rounded-xl hover:bg-green-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    Send ${amount || '0.00'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <p className="text-center text-gray-500 mt-6">
          * This is a demo interface for demonstration purposes
        </p>
      </div>
    </div>
  );
};