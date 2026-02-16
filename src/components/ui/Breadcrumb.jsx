import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const Breadcrumb = ({ items = [] }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Auto-generate breadcrumbs based on current path if no items provided
  const generateBreadcrumbs = () => {
    const pathSegments = location?.pathname?.split('/')?.filter(Boolean);
    const breadcrumbs = [{ label: 'Accueil', path: '/property-search', icon: 'Home' }];

    const pathMap = {
      'property-search': { label: 'Recherche', icon: 'Search' },
      'property-details': { label: 'Détails du bien', icon: 'Building' },
      'saved-properties': { label: 'Mes Favoris', icon: 'Heart' },
      'messages': { label: 'Messages', icon: 'MessageCircle' },
      'user-dashboard': { label: 'Tableau de Bord', icon: 'LayoutDashboard' },
      'property-management': { label: 'Mes Biens', icon: 'Building2' }
    };

    pathSegments?.forEach((segment, index) => {
      const path = '/' + pathSegments?.slice(0, index + 1)?.join('/');
      const mappedItem = pathMap?.[segment];
      
      if (mappedItem) {
        breadcrumbs?.push({
          label: mappedItem?.label,
          path: path,
          icon: mappedItem?.icon
        });
      }
    });

    return breadcrumbs;
  };

  const breadcrumbItems = items?.length > 0 ? items : generateBreadcrumbs();

  const handleNavigation = (path, index) => {
    // Don't navigate if it's the last item (current page)
    if (index < breadcrumbItems?.length - 1) {
      navigate(path);
    }
  };

  if (breadcrumbItems?.length <= 1) {
    return null;
  }

  return (
    <nav className="flex items-center space-x-2 text-sm font-body mb-6" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2">
        {breadcrumbItems?.map((item, index) => {
          const isLast = index === breadcrumbItems?.length - 1;
          const isClickable = !isLast && item?.path;

          return (
            <li key={index} className="flex items-center space-x-2">
              {index > 0 && (
                <Icon 
                  name="ChevronRight" 
                  size={14} 
                  className="text-muted-foreground flex-shrink-0" 
                />
              )}
              <div className="flex items-center space-x-1">
                {item?.icon && (
                  <Icon 
                    name={item?.icon} 
                    size={14} 
                    className={isLast ? 'text-primary' : 'text-muted-foreground'} 
                  />
                )}
                
                {isClickable ? (
                  <button
                    onClick={() => handleNavigation(item?.path, index)}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 truncate max-w-32 sm:max-w-none"
                    title={item?.label}
                  >
                    {item?.label}
                  </button>
                ) : (
                  <span 
                    className={`truncate max-w-32 sm:max-w-none ${
                      isLast ? 'text-primary font-medium' : 'text-muted-foreground'
                    }`}
                    title={item?.label}
                  >
                    {item?.label}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;