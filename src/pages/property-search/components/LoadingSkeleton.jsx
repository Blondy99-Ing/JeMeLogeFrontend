import React from 'react';

const LoadingSkeleton = ({ viewMode = 'grid' }) => {
  if (viewMode === 'map') {
    return (
      <div className="h-[600px] bg-muted rounded-lg animate-pulse flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-muted-foreground/20 rounded-full mx-auto mb-4"></div>
          <div className="w-32 h-4 bg-muted-foreground/20 rounded mx-auto"></div>
        </div>
      </div>
    );
  }

  if (viewMode === 'list') {
    return (
      <div className="space-y-4">
        {[...Array(5)]?.map((_, index) => (
          <div key={index} className="bg-card border border-border rounded-lg overflow-hidden animate-pulse">
            <div className="flex flex-col sm:flex-row">
              <div className="w-full sm:w-80 h-48 sm:h-40 bg-muted"></div>
              <div className="flex-1 p-4 sm:p-6">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <div className="space-y-2 flex-1">
                      <div className="h-5 bg-muted rounded w-3/4"></div>
                      <div className="h-4 bg-muted rounded w-1/2"></div>
                    </div>
                    <div className="h-6 bg-muted rounded w-20"></div>
                  </div>
                  <div className="flex space-x-4">
                    <div className="h-4 bg-muted rounded w-16"></div>
                    <div className="h-4 bg-muted rounded w-16"></div>
                    <div className="h-4 bg-muted rounded w-16"></div>
                  </div>
                  <div className="h-4 bg-muted rounded w-full"></div>
                  <div className="h-4 bg-muted rounded w-2/3"></div>
                  <div className="flex justify-between items-center pt-2">
                    <div className="h-4 bg-muted rounded w-24"></div>
                    <div className="h-8 bg-muted rounded w-24"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Grid view (default)
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {[...Array(9)]?.map((_, index) => (
        <div key={index} className="bg-card border border-border rounded-lg overflow-hidden animate-pulse">
          <div className="h-48 bg-muted"></div>
          <div className="p-4">
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div className="h-5 bg-muted rounded w-3/4"></div>
                <div className="h-5 bg-muted rounded w-16"></div>
              </div>
              <div className="h-4 bg-muted rounded w-1/2"></div>
              <div className="flex space-x-4">
                <div className="h-4 bg-muted rounded w-16"></div>
                <div className="h-4 bg-muted rounded w-16"></div>
              </div>
              <div className="flex space-x-2">
                <div className="h-6 bg-muted rounded w-16"></div>
                <div className="h-6 bg-muted rounded w-16"></div>
                <div className="h-6 bg-muted rounded w-16"></div>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-border">
                <div className="h-4 bg-muted rounded w-20"></div>
                <div className="h-4 bg-muted rounded w-16"></div>
              </div>
              <div className="h-10 bg-muted rounded w-full"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;