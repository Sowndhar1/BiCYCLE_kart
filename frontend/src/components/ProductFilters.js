import React, { useState } from 'react';
import {
  Box,
  Typography,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Slider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Button,
  Divider
} from '@mui/material';
import { ExpandMore, FilterList, Clear } from '@mui/icons-material';

const ProductFilters = ({ filters, setFilters, onApplyFilters }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const categories = ['All', 'E-Cycles', 'Mountain', 'City', 'Hybrid', 'Road', 'Kids', 'Accessories'];
  const brands = ['All', 'Hero Lectro', 'Firefox', 'Atlas', 'Hero Cycles', 'Speedster', 'Mountain King', 'Urban', 'TrailX', 'Cruiser', 'FunBikes', 'Runner', 'Explorer', 'Mini', 'Nexova', 'Xaipro', 'Safety First'];
  const ratings = [4.5, 4.0, 3.5, 3.0];

  const handleCategoryChange = (category) => {
    setLocalFilters(prev => ({
      ...prev,
      category: category === 'All' ? '' : category
    }));
  };

  const handleBrandChange = (brand) => {
    setLocalFilters(prev => ({
      ...prev,
      brand: brand === 'All' ? '' : brand
    }));
  };

  const handleRatingChange = (rating) => {
    setLocalFilters(prev => ({
      ...prev,
      minRating: rating
    }));
  };

  const handlePriceChange = (event, newValue) => {
    setLocalFilters(prev => ({
      ...prev,
      priceRange: newValue
    }));
  };

  const handleSortChange = (sortBy) => {
    setLocalFilters(prev => ({
      ...prev,
      sort: sortBy
    }));
  };

  const applyFilters = () => {
    setFilters(localFilters);
    onApplyFilters(localFilters);
  };

  const clearFilters = () => {
    const clearedFilters = {
      category: '',
      brand: '',
      minRating: 0,
      priceRange: [0, 50000],
      sort: ''
    };
    setLocalFilters(clearedFilters);
    setFilters(clearedFilters);
    onApplyFilters(clearedFilters);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (localFilters.category) count++;
    if (localFilters.brand) count++;
    if (localFilters.minRating > 0) count++;
    if (localFilters.priceRange[0] > 0 || localFilters.priceRange[1] < 50000) count++;
    if (localFilters.sort) count++;
    return count;
  };

  return (
    <Box sx={{ 
      width: 280, 
      bgcolor: 'white', 
      borderRadius: 2, 
      p: 2, 
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      height: 'fit-content',
      position: 'sticky',
      top: 20
    }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h6" fontWeight={600} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <FilterList />
          Filters
        </Typography>
        {getActiveFiltersCount() > 0 && (
          <Chip 
            label={getActiveFiltersCount()} 
            size="small" 
            color="primary" 
            sx={{ fontWeight: 600 }}
          />
        )}
      </Box>

      {/* Sort Options */}
      <Accordion defaultExpanded sx={{ mb: 2, boxShadow: 'none', border: '1px solid #e0e0e0' }}>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography variant="subtitle2" fontWeight={600}>Sort By</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <FormGroup>
            <FormControlLabel
              control={
                <Checkbox
                  checked={localFilters.sort === ''}
                  onChange={() => handleSortChange('')}
                  size="small"
                />
              }
              label="Featured"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={localFilters.sort === 'price_asc'}
                  onChange={() => handleSortChange('price_asc')}
                  size="small"
                />
              }
              label="Price: Low to High"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={localFilters.sort === 'price_desc'}
                  onChange={() => handleSortChange('price_desc')}
                  size="small"
                />
              }
              label="Price: High to Low"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={localFilters.sort === 'newest'}
                  onChange={() => handleSortChange('newest')}
                  size="small"
                />
              }
              label="Newest First"
            />
          </FormGroup>
        </AccordionDetails>
      </Accordion>

      {/* Category Filter */}
      <Accordion defaultExpanded sx={{ mb: 2, boxShadow: 'none', border: '1px solid #e0e0e0' }}>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography variant="subtitle2" fontWeight={600}>Category</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <FormGroup>
            {categories.map((category) => (
              <FormControlLabel
                key={category}
                control={
                  <Checkbox
                    checked={localFilters.category === (category === 'All' ? '' : category)}
                    onChange={() => handleCategoryChange(category)}
                    size="small"
                  />
                }
                label={category}
              />
            ))}
          </FormGroup>
        </AccordionDetails>
      </Accordion>

      {/* Brand Filter */}
      <Accordion defaultExpanded sx={{ mb: 2, boxShadow: 'none', border: '1px solid #e0e0e0' }}>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography variant="subtitle2" fontWeight={600}>Brand</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <FormGroup>
            {brands.slice(0, 8).map((brand) => (
              <FormControlLabel
                key={brand}
                control={
                  <Checkbox
                    checked={localFilters.brand === (brand === 'All' ? '' : brand)}
                    onChange={() => handleBrandChange(brand)}
                    size="small"
                  />
                }
                label={brand}
              />
            ))}
            {brands.length > 8 && (
              <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                +{brands.length - 8} more brands
              </Typography>
            )}
          </FormGroup>
        </AccordionDetails>
      </Accordion>

      {/* Price Range Filter */}
      <Accordion defaultExpanded sx={{ mb: 2, boxShadow: 'none', border: '1px solid #e0e0e0' }}>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography variant="subtitle2" fontWeight={600}>Price Range</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Box sx={{ px: 1 }}>
            <Slider
              value={localFilters.priceRange}
              onChange={handlePriceChange}
              valueLabelDisplay="auto"
              min={0}
              max={50000}
              step={1000}
              valueLabelFormat={(value) => `₹${value.toLocaleString()}`}
              sx={{ mb: 2 }}
            />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
              <Typography variant="caption">₹{localFilters.priceRange[0].toLocaleString()}</Typography>
              <Typography variant="caption">₹{localFilters.priceRange[1].toLocaleString()}</Typography>
            </Box>
          </Box>
        </AccordionDetails>
      </Accordion>

      {/* Rating Filter */}
      <Accordion defaultExpanded sx={{ mb: 2, boxShadow: 'none', border: '1px solid #e0e0e0' }}>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography variant="subtitle2" fontWeight={600}>Rating</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <FormGroup>
            {ratings.map((rating) => (
              <FormControlLabel
                key={rating}
                control={
                  <Checkbox
                    checked={localFilters.minRating === rating}
                    onChange={() => handleRatingChange(rating)}
                    size="small"
                  />
                }
                label={`${rating}★ & above`}
              />
            ))}
          </FormGroup>
        </AccordionDetails>
      </Accordion>

      <Divider sx={{ my: 2 }} />

      {/* Action Buttons */}
      <Box sx={{ display: 'flex', gap: 1 }}>
        <Button
          variant="contained"
          onClick={applyFilters}
          fullWidth
          sx={{
            background: 'linear-gradient(90deg, #00ff88 0%, #00ccff 100%)',
            color: '#000',
            fontWeight: 600,
            '&:hover': {
              background: 'linear-gradient(90deg, #00ccff 0%, #00ff88 100%)',
            }
          }}
        >
          Apply Filters
        </Button>
        {getActiveFiltersCount() > 0 && (
          <Button
            variant="outlined"
            onClick={clearFilters}
            startIcon={<Clear />}
            sx={{ minWidth: 'auto', px: 1 }}
          >
            Clear
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default ProductFilters; 