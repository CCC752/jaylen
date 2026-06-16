import { Link, useLocation } from 'react-router';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const isActive = (path: string) => location.pathname === path;

  // Cấu trúc Menu
  const navItems = [
    { path: '/', label: 'Trang chủ' },
    {
      id: 'kham-pha',
      label: 'Khám phá',
      children: [
        { path: '/history', label: 'Lịch sử' },
        { path: '/culture', label: 'Văn hóa' },
        { path: '/nature', label: 'Thiên nhiên' },
        { path: '/cuisine', label: 'Ẩm thực' },
        { path: '/labor', label: 'Con người' },
      ]
    },
    { path: '/tours', label: 'Tours & Đặt chỗ' },
    {
      id: 'tien-ich',
      label: 'Tiện ích & Cộng đồng',
      children: [
        { path: '/utilities', label: 'Cẩm nang chuyến đi' },
        { path: '/digital-experience', label: 'Thư viện & VR 360' },
        { path: '/community', label: 'Cộng đồng xê dịch' },
        { path: '/sustainable', label: 'Du lịch bền vững' },
        { path: '/map', label: 'Bản đồ' },
      ]
    }
  ];

  return (
    <nav className="bg-[var(--navy)] text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="text-xl font-bold tracking-tight text-[var(--orange)] flex items-center gap-2">
            Hạ Long <span className="text-white font-medium">Bay</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              item.children ? (
                /* Dropdown Menu */
                <div key={item.id} className="relative group">
                  <button className="px-3 py-2 rounded-md hover:bg-[var(--purple)] transition-colors flex items-center gap-1">
                    {item.label}
                    <ChevronDown size={16} className="group-hover:rotate-180 transition-transform" />
                  </button>
                  <div className="absolute top-full left-0 mt-1 w-48 bg-white text-[var(--navy)] rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all flex flex-col py-2 border border-gray-100">
                    {item.children.map(child => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className={`px-4 py-2 text-sm hover:bg-orange-50 hover:text-[var(--orange)] transition-colors ${isActive(child.path) ? 'font-bold text-[var(--orange)] bg-orange-50' : ''}`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                /* Single Link */
                <Link
                  key={item.path}
                  to={item.path!}
                  className={`px-3 py-2 rounded-md transition-colors ${
                    isActive(item.path!)
                      ? 'bg-[var(--orange)] text-white font-medium'
                      : 'hover:bg-[var(--purple)]'
                  }`}
                >
                  {item.label}
                </Link>
              )
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md hover:bg-[var(--purple)] transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 pt-2 border-t border-gray-700">
            {navItems.map((item) => (
              item.children ? (
                <div key={item.id} className="mb-2">
                  <button
                    onClick={() => setOpenDropdown(openDropdown === item.id ? null : item.id)}
                    className="w-full flex items-center justify-between px-3 py-2 text-left rounded-md hover:bg-[var(--purple)] transition-colors"
                  >
                    {item.label}
                    <ChevronDown size={16} className={`transform transition-transform ${openDropdown === item.id ? 'rotate-180' : ''}`} />
                  </button>
                  {openDropdown === item.id && (
                    <div className="pl-6 pr-3 py-2 space-y-2 bg-[var(--purple)]/30 rounded-md mt-1">
                      {item.children.map(child => (
                        <Link
                          key={child.path}
                          to={child.path}
                          onClick={() => setIsMenuOpen(false)}
                          className={`block px-3 py-2 rounded-md text-sm transition-colors ${
                            isActive(child.path) ? 'bg-[var(--orange)] text-white font-medium' : 'hover:bg-[var(--orange)]/50'
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.path}
                  to={item.path!}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md mb-2 transition-colors ${
                    isActive(item.path!)
                      ? 'bg-[var(--orange)] text-white font-medium'
                      : 'hover:bg-[var(--purple)]'
                  }`}
                >
                  {item.label}
                </Link>
              )
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}