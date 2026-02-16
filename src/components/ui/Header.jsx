import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';

const Header = () => {
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [messageCount, setMessageCount] = useState(3);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    { label: 'Recherche', path: '/property-search', icon: 'Search' },
    { label: 'Mes Favoris', path: '/saved-properties', icon: 'Heart' },
    { label: 'Messages', path: '/messages', icon: 'MessageCircle', badge: messageCount },
    { label: 'Tableau de Bord', path: '/user-dashboard', icon: 'LayoutDashboard' },
    { label: 'Mes Biens', path: '/property-management', icon: 'Building2', roleRequired: 'landlord' }
  ];

  const userRole = 'landlord'; // This would come from auth context
  const userName = 'Marie Dubois';
  const userAvatar = '/assets/images/avatar.jpg';

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const handleSearch = (e) => {
    e?.preventDefault();
    if (searchQuery?.trim()) {
      navigate(`/property-search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchExpanded(false);
    }
  };

  const handleLogoClick = () => {
    navigate('/property-search');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const handleLogout = () => {
    // Logout logic would go here
    console.log('Logging out...');
    setIsUserMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isUserMenuOpen && !event?.target?.closest('.user-menu-container')) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isUserMenuOpen]);

  const filteredNavItems = navigationItems?.filter(item => 
    !item?.roleRequired || item?.roleRequired === userRole
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border shadow-subtle">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-16 px-4 lg:px-6">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={handleLogoClick}
              className="flex items-center space-x-2 hover:opacity-80 transition-opacity duration-200"
            >
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Home" size={20} color="white" />
              </div>
              <span className="font-heading font-bold text-xl text-primary hidden sm:block">
                Je Me Loge
              </span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {filteredNavItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`relative flex items-center space-x-2 px-3 py-2 rounded-lg font-body font-medium transition-all duration-200 ${
                  location?.pathname === item?.path
                    ? 'text-primary bg-muted' :'text-muted-foreground hover:text-primary hover:bg-muted/50'
                }`}
              >
                <Icon name={item?.icon} size={18} />
                <span>{item?.label}</span>
                {item?.badge && item?.badge > 0 && (
                  <span className="absolute -top-1 -right-1 bg-error text-error-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse-gentle">
                    {item?.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* Desktop Search & User Menu */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Search */}
            <div className="relative">
              {isSearchExpanded ? (
                <form onSubmit={handleSearch} className="flex items-center">
                  <Input
                    type="search"
                    placeholder="Rechercher un bien..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e?.target?.value)}
                    className="w-64 pr-10"
                    autoFocus
                  />
                  <Button
                    type="submit"
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2"
                  >
                    <Icon name="Search" size={16} />
                  </Button>
                </form>
              ) : (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsSearchExpanded(true)}
                  className="text-muted-foreground hover:text-primary"
                >
                  <Icon name="Search" size={20} />
                </Button>
              )}
            </div>

            {/* User Menu */}
            <div className="relative user-menu-container">
              <button
                onClick={toggleUserMenu}
                className="flex items-center space-x-2 p-2 rounded-lg hover:bg-muted transition-colors duration-200"
              >
                <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                  <span className="font-heading font-semibold text-sm text-secondary-foreground">
                    {userName?.split(' ')?.map(n => n?.[0])?.join('')}
                  </span>
                </div>
                <Icon name="ChevronDown" size={16} className="text-muted-foreground" />
              </button>

              {isUserMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-lg shadow-elevated py-2">
                  <div className="px-4 py-2 border-b border-border">
                    <p className="font-body font-semibold text-sm text-popover-foreground">{userName}</p>
                    <p className="font-caption text-xs text-muted-foreground capitalize">{userRole}</p>
                  </div>
                  <button
                    onClick={() => {
                      navigate('/profile');
                      setIsUserMenuOpen(false);
                    }}
                    className="w-full flex items-center space-x-2 px-4 py-2 text-left hover:bg-muted transition-colors duration-200"
                  >
                    <Icon name="User" size={16} />
                    <span className="font-body text-sm">Mon Profil</span>
                  </button>
                  <button
                    onClick={() => {
                      navigate('/settings');
                      setIsUserMenuOpen(false);
                    }}
                    className="w-full flex items-center space-x-2 px-4 py-2 text-left hover:bg-muted transition-colors duration-200"
                  >
                    <Icon name="Settings" size={16} />
                    <span className="font-body text-sm">Paramètres</span>
                  </button>
                  <hr className="my-2 border-border" />
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-2 px-4 py-2 text-left hover:bg-muted transition-colors duration-200 text-error"
                  >
                    <Icon name="LogOut" size={16} />
                    <span className="font-body text-sm">Déconnexion</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSearchExpanded(true)}
              className="text-muted-foreground hover:text-primary"
            >
              <Icon name="Search" size={20} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMobileMenu}
              className="text-muted-foreground hover:text-primary"
            >
              <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
            </Button>
          </div>
        </div>

        {/* Mobile Search Overlay */}
        {isSearchExpanded && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-card border-b border-border p-4 shadow-subtle">
            <form onSubmit={handleSearch} className="flex items-center space-x-2">
              <Input
                type="search"
                placeholder="Rechercher un bien..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e?.target?.value)}
                className="flex-1"
                autoFocus
              />
              <Button type="submit" variant="default" size="icon">
                <Icon name="Search" size={16} />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setIsSearchExpanded(false)}
              >
                <Icon name="X" size={16} />
              </Button>
            </form>
          </div>
        )}

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-card border-b border-border shadow-elevated">
            <nav className="py-4">
              {filteredNavItems?.map((item) => (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`relative w-full flex items-center space-x-3 px-6 py-3 font-body font-medium transition-colors duration-200 ${
                    location?.pathname === item?.path
                      ? 'text-primary bg-muted border-r-2 border-primary' :'text-muted-foreground hover:text-primary hover:bg-muted/50'
                  }`}
                >
                  <Icon name={item?.icon} size={20} />
                  <span>{item?.label}</span>
                  {item?.badge && item?.badge > 0 && (
                    <span className="ml-auto bg-error text-error-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse-gentle">
                      {item?.badge}
                    </span>
                  )}
                </button>
              ))}
              <hr className="my-4 mx-6 border-border" />
              <div className="px-6 py-2">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                    <span className="font-heading font-semibold text-secondary-foreground">
                      {userName?.split(' ')?.map(n => n?.[0])?.join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-body font-semibold text-sm text-foreground">{userName}</p>
                    <p className="font-caption text-xs text-muted-foreground capitalize">{userRole}</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <button
                    onClick={() => {
                      navigate('/profile');
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-muted rounded-lg transition-colors duration-200"
                  >
                    <Icon name="User" size={18} />
                    <span className="font-body text-sm">Mon Profil</span>
                  </button>
                  <button
                    onClick={() => {
                      navigate('/settings');
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-muted rounded-lg transition-colors duration-200"
                  >
                    <Icon name="Settings" size={18} />
                    <span className="font-body text-sm">Paramètres</span>
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-muted rounded-lg transition-colors duration-200 text-error"
                  >
                    <Icon name="LogOut" size={18} />
                    <span className="font-body text-sm">Déconnexion</span>
                  </button>
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;