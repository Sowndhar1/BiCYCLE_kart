import React from 'react';
import { Box, Typography, Paper } from '@mui/material';

function About() {
  return (
    <Box sx={{ background: 'linear-gradient(135deg, #e3f0ff 0%, #fff 100%)', minHeight: '100vh', pb: 6 }}>
      <Box maxWidth={800} mx="auto" px={2} pt={6}>
        <Paper elevation={4} sx={{ p: 5, borderRadius: 4, bgcolor: '#fff' }}>
          <Typography variant="h3" fontWeight={800} mb={2}>About BicycleKart</Typography>
          <Typography variant="h6" color="text.secondary" mb={3}>
            BicycleKart is your one-stop shop for all things cycling. Founded by passionate riders, we believe every journey is better on two wheels.
          </Typography>
          <Typography fontSize={18} mb={2}>
            Our mission is to make cycling accessible, fun, and safe for everyone. Whether you’re a pro racer, a weekend explorer, or a parent teaching your child to ride, we have the perfect bike for you.
          </Typography>
          <Typography fontSize={18}>
            We’re committed to quality, service, and community. Join us and ride into the future!
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}

export default About; 