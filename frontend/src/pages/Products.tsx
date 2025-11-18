import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { Product } from '../types';
import { productAPI } from '../services/api';
import { ProductCard } from '../components/ProductCard';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Loader } from '../components/ui/Loader';
import { useDebounce } from '../hooks/useDebounce';
import { logger } from '../utils/logger';
import { PAGINATION, SORT_OPTIONS } from '../utils/constants';

interface ProductParams {
  sort?: string;
  search?: string;
  limit?: number;
  category?: string;
  featured?: boolean;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
}

export const Products: React.FC = React.memo(() => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState(SORT_OPTIONS.NEWEST);
  
  // Debounce search term to avoid excessive API calls
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const params: ProductParams = {
        sort: sortBy,
        limit: PAGINATION.DEFAULT_LIMIT,
      };

      if (debouncedSearchTerm.trim()) {
        params.search = debouncedSearchTerm.trim();
      }

      const response = await productAPI.getProducts(params);
      if (response.success && response.data) {
        setProducts(response.data.products || []);
      }
    } catch (error) {
      logger.error('Error fetching products', { error, params: { sortBy, searchTerm: debouncedSearchTerm } });
    } finally {
      setLoading(false);
    }
  }, [sortBy, debouncedSearchTerm]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    fetchProducts();
  }, [fetchProducts]);

  const handleClearSearch = useCallback(() => {
    setSearchTerm('');
  }, []);

  const sortedProducts = useMemo(() => {
    // Additional client-side sorting if needed
    return products;
  }, [products]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">All Products</h1>
          
          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <form onSubmit={handleSearch} className="flex-1">
              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1"
                />
                <Button type="submit" variant="primary">
                  Search
                </Button>
              </div>
            </form>

            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700">Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                aria-label="Sort products"
              >
                <option value={SORT_OPTIONS.NEWEST}>Newest</option>
                <option value={SORT_OPTIONS.PRICE_ASC}>Price: Low to High</option>
                <option value={SORT_OPTIONS.PRICE_DESC}>Price: High to Low</option>
                <option value={SORT_OPTIONS.RATING}>Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="flex justify-center py-12">
            <Loader size="lg" text="Loading products..." />
          </div>
        ) : sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No products found.</p>
            {debouncedSearchTerm && (
              <Button
                variant="outline"
                className="mt-4"
                onClick={handleClearSearch}
              >
                Clear Search
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
});

Products.displayName = 'Products';

