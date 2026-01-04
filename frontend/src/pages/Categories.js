import React from 'react';
import { Box, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const categories = [
  { 
    label: 'E-Cycles', 
    value: 'E-Cycles', 
    icon: '⚡', 
    desc: 'Electric cycles for modern commuting',
    image: 'https://m.media-amazon.com/images/G/31/IMG25/Sports/May/World/Bicycle/Day/Electric_cyles._SS400_QL85_FMpng_.png',
    bgColor: '#e8f5e8',
    shortDesc: 'Eco-friendly commuting'
  },
  { 
    label: 'Adult Geared', 
    value: 'Mountain', 
    icon: '🚵‍♂️', 
    desc: 'Adventure and trail riding',
    image: '/84e96eee-0332-45c8-92f2-eb8b4f6fd17a-size-400x400.webp',
    bgColor: '#fff8e1',
    shortDesc: 'Off-road adventures'
  },
  { 
    label: 'Single Speed', 
    value: 'City', 
    icon: '🚲', 
    desc: 'Urban commuting and city rides',
    image: 'https://m.media-amazon.com/images/G/31/IMG25/Sports/May/World/Bicycle/Day/Single_speed._SS400_QL85_FMpng_.png',
    bgColor: '#e3f2fd',
    shortDesc: 'Urban mobility'
  },
  { 
    label: 'Kids Cycle', 
    value: 'Kids', 
    icon: '🚴‍♀️', 
    desc: 'Fun and safe bikes for children',
    image: 'https://m.media-amazon.com/images/G/31/IMG25/Sports/May/World/Bicycle/Day/Kids_cycles._SS400_QL85_FMpng_.png',
    bgColor: '#fce4ec',
    shortDesc: 'Safe riding for kids'
  },
  { 
    label: 'Accessories', 
    value: 'Accessories', 
    icon: '🛠️', 
    desc: 'Essential gear and parts',
    image: 'https://m.media-amazon.com/images/G/31/IMG25/Sports/May/World/Bicycle/Day/Helmet__acc._SS400_QL85_FMpng_.png',
    bgColor: '#e8f5e8',
    shortDesc: 'Complete cycling gear'
  },
];

function Categories() {
  const navigate = useNavigate();
  return (
    <Box sx={{ background: 'linear-gradient(135deg, #e3f0ff 0%, #fff 100%)', minHeight: '100vh', pb: 6 }}>
      <Box maxWidth={1200} mx="auto" px={2} pt={6}>
        <Box textAlign="center" mb={6}>
          <Typography variant="h2" fontWeight={900} color="#1a1a1a" gutterBottom sx={{ fontSize: { xs: '2rem', md: '3rem' } }}>
            SHOP BY CATEGORY
          </Typography>
          <Typography variant="h6" color="#666" sx={{ maxWidth: 600, mx: 'auto' }}>
            Explore our comprehensive collection of bicycles and accessories from top brands
          </Typography>
        </Box>
        
        <Grid container spacing={4} justifyContent="center">
          {categories.map((cat, index) => (
            <Grid xs={12} sm={6} md={4} lg={3} key={cat.label}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card
                  sx={{
                    height: 400,
                    borderRadius: 4,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    border: '2px solid transparent',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    '&:hover': {
                      borderColor: '#00ff88',
                      boxShadow: '0 10px 30px rgba(0,255,136,0.2)',
                      transform: 'translateY(-8px)',
                      '& .category-image': {
                        transform: 'scale(1.05)'
                      }
                    }
                  }}
                  onClick={() => navigate(`/shop?category=${cat.value}`)}
                >
                  {/* Top Section with Background Color, Icon, Category Name and Description */}
                  <Box sx={{
                    height: '35%',
                    background: cat.bgColor,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                    p: 2
                  }}>
                    {/* Category Icon */}
                    <Typography variant="h3" sx={{ 
                      fontSize: '2rem', 
                      mb: 1,
                      filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
                    }}>
                      {cat.icon}
                    </Typography>
                    {/* Category Name */}
                    <Typography variant="h6" fontWeight={700} color="#1a1a1a" textAlign="center" sx={{ 
                      zIndex: 2, 
                      mb: 0.5,
                      fontSize: '1rem'
                    }}>
                      {cat.label}
                    </Typography>
                    {/* Short Description */}
                    <Typography variant="caption" color="#666" textAlign="center" sx={{ 
                      fontSize: '0.75rem',
                      lineHeight: 1.2,
                      maxWidth: '90%'
                    }}>
                      {cat.shortDesc}
                    </Typography>
                  </Box>
                  
                  {/* Bottom Section with Image */}
                  <Box sx={{ 
                    height: 240, 
                    background: 'white',
                    overflow: 'hidden',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    p: 2
                  }}>
                    <img 
                      src={cat.image} 
                      alt={cat.label}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        transition: 'all 0.3s ease',
                        maxWidth: '100%',
                        maxHeight: '100%'
                      }}
                      className="category-image"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/300x200?text=Category+Image';
                      }}
                    />
                  </Box>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}

export default Categories; 