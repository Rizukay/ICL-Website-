import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { List, X } from 'phosphor-react';


export const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  // Safe location hook with fallback
  let location;
  try {
    location = useLocation();
  } catch (error) {
    console.error('Navigation: Router context not available');
    location = { pathname: '/' };
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Faculty', path: '/faculty' },
    { label: 'Programmes', path: '/programmes' },
    { label: 'Admissions', path: '/admissions', hasSubmenu: true },
    { label: 'Campus', path: '/campus' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'nav-luxury shadow-lg' : 'bg-white shadow-lg'
      }`}>
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-24">
            {/* Logo and Title */}
           <Link to="/" className="flex items-center space-x-4 group">
  <div className="w-20 h-20 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-105">
    <img
      src="/logo.png"
      alt="International College Lahore Logo"
      className="w-20 h-20 object-contain"
    />
<div className="text-lg md:text-xl lg:text-3xl font-bold tracking-tight text-university-navy whitespace-nowrap">
  International College Lahore
</div>

  </div>
</Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <div key={item.path} className="relative group">
                  <Link
                    to={item.path}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 relative overflow-hidden ${
                      location.pathname === item.path
                        ? 'bg-university-gold text-university-navy'
                        : 'text-university-gray hover:text-university-navy'
                    }`}
                    style={{ backgroundColor: location.pathname === item.path ? '#FFBF00' : 'transparent' }}
                  >
                    <span className="relative z-10">{item.label}</span>
                    {location.pathname !== item.path && (
                      <div 
                        className="absolute inset-0 bg-university-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                        style={{ backgroundColor: '#FFBF00' }}
                      />
                    )}
                  </Link>
                  
                  {item.hasSubmenu && (
                    <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50">
                      <div className="py-2 bg-white rounded-lg">
                       
                        <a
                          href="https://form.jotform.com/ICLCollege/OnlineApplicationForm"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block px-4 py-2 text-university-gray hover:bg-university-gold hover:text-university-navy transition-colors duration-200"
                        >
                          Apply Online
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-university-gray hover:text-university-navy transition-colors duration-200"
            >
              {isMobileMenuOpen ? (
                <X size={24} weight="light" />
              ) : (
                <List size={24} weight="light" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu */}
      <div className={`fixed top-0 right-0 h-full w-80 bg-white z-50 transform transition-transform duration-300 lg:hidden ${
        isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-university-navy">Menu</h2>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 rounded-lg text-university-gray hover:text-university-navy transition-colors duration-200"
          >
            <X size={24} weight="light" />
          </button>
        </div>
        
        <div className="py-6">
          {navItems.map((item) => (
            <div key={item.path}>
              <Link
                to={item.path}
                className={`block px-6 py-4 text-lg transition-colors duration-200 ${
                  location.pathname === item.path
                    ? 'bg-university-light text-university-navy border-r-4 border-university-gold'
                    : 'text-university-gray hover:bg-university-light hover:text-university-navy'
                }`}
              >
                {item.label}
              </Link>
              
              {item.hasSubmenu && (
                <div className="ml-6 border-l border-university-light">
                  <Link
                    to="/admissions"
                    className="block px-6 py-3 text-university-gray hover:text-university-navy transition-colors duration-200"
                  >
                    Requirements
                  </Link>
                  <a
                    href="https://form.jotform.com/ICLCollege/OnlineApplicationForm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-6 py-3 text-university-gray hover:text-university-navy transition-colors duration-200"
                  >
                    Apply Online
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Spacer for fixed navigation */}
      <div className="h-24" />
    </>
  );
};