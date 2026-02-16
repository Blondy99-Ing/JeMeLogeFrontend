import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PropertyImageGallery = ({ images = [], propertyTitle = '' }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFullScreenOpen, setIsFullScreenOpen] = useState(false);

  const handlePrevious = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? images?.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentImageIndex((prev) => 
      prev === images?.length - 1 ? 0 : prev + 1
    );
  };

  const handleThumbnailClick = (index) => {
    setCurrentImageIndex(index);
  };

  const openFullScreen = () => {
    setIsFullScreenOpen(true);
  };

  const closeFullScreen = () => {
    setIsFullScreenOpen(false);
  };

  if (!images?.length) {
    return (
      <div className="w-full h-96 bg-muted rounded-lg flex items-center justify-center">
        <div className="text-center">
          <Icon name="ImageOff" size={48} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-muted-foreground font-body">Aucune image disponible</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Main Gallery */}
      <div className="space-y-4">
        {/* Main Image */}
        <div className="relative group">
          <div className="relative w-full h-96 lg:h-[500px] rounded-lg overflow-hidden bg-muted">
            <Image
              src={images?.[currentImageIndex]?.url}
              alt={`${propertyTitle} - Image ${currentImageIndex + 1}`}
              className="w-full h-full object-cover"
            />
            
            {/* Navigation Arrows */}
            {images?.length > 1 && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handlePrevious}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-card/80 hover:bg-card text-foreground shadow-subtle opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-10 h-10"
                >
                  <Icon name="ChevronLeft" size={20} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-card/80 hover:bg-card text-foreground shadow-subtle opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-10 h-10"
                >
                  <Icon name="ChevronRight" size={20} />
                </Button>
              </>
            )}

            {/* Full Screen Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={openFullScreen}
              className="absolute top-4 right-4 bg-card/80 hover:bg-card text-foreground shadow-subtle opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-10 h-10"
            >
              <Icon name="Maximize2" size={20} />
            </Button>

            {/* Image Counter */}
            <div className="absolute bottom-4 right-4 bg-card/90 text-foreground px-3 py-1 rounded-full text-sm font-body">
              {currentImageIndex + 1} / {images?.length}
            </div>
          </div>
        </div>

        {/* Thumbnails */}
        {images?.length > 1 && (
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {images?.map((image, index) => (
              <button
                key={index}
                onClick={() => handleThumbnailClick(index)}
                className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                  index === currentImageIndex
                    ? 'border-primary shadow-subtle'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <Image
                  src={image?.url}
                  alt={`${propertyTitle} - Miniature ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
      {/* Full Screen Modal */}
      {isFullScreenOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center">
          <div className="relative w-full h-full flex items-center justify-center p-4">
            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={closeFullScreen}
              className="absolute top-4 right-4 bg-card/20 hover:bg-card/40 text-white z-10 w-12 h-12"
            >
              <Icon name="X" size={24} />
            </Button>

            {/* Navigation Arrows */}
            {images?.length > 1 && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handlePrevious}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-card/20 hover:bg-card/40 text-white z-10 w-12 h-12"
                >
                  <Icon name="ChevronLeft" size={24} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-card/20 hover:bg-card/40 text-white z-10 w-12 h-12"
                >
                  <Icon name="ChevronRight" size={24} />
                </Button>
              </>
            )}

            {/* Full Screen Image */}
            <div className="max-w-full max-h-full">
              <Image
                src={images?.[currentImageIndex]?.url}
                alt={`${propertyTitle} - Image ${currentImageIndex + 1}`}
                className="max-w-full max-h-full object-contain"
              />
            </div>

            {/* Image Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-card/90 text-foreground px-4 py-2 rounded-full font-body">
              {currentImageIndex + 1} / {images?.length}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PropertyImageGallery;