import React, { useState } from 'react';
import { Box, Typography, Paper, TextField, Button, Stack } from '@mui/material';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <Box sx={{ background: 'linear-gradient(135deg, #e3f0ff 0%, #fff 100%)', minHeight: '100vh', pb: 6 }}>
      <Box maxWidth={600} mx="auto" px={2} pt={6}>
        <Paper elevation={4} sx={{ p: 5, borderRadius: 4, bgcolor: '#fff' }}>
          <Typography variant="h3" fontWeight={800} mb={2}>Contact Us</Typography>
          <Typography variant="h6" color="text.secondary" mb={3}>
            Have a question or need help? Reach out to us!
          </Typography>
          <Typography fontSize={18} mb={2}>
            Email: <a href="mailto:support@bicyclekart.com">support@bicyclekart.com</a>
          </Typography>
          <form onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField label="Name" name="name" value={form.name} onChange={handleChange} required fullWidth />
              <TextField label="Email" name="email" value={form.email} onChange={handleChange} required fullWidth type="email" />
              <TextField label="Message" name="message" value={form.message} onChange={handleChange} required fullWidth multiline rows={4} />
              <Button type="submit" variant="contained" sx={{ borderRadius: 3 }}>Send Message</Button>
            </Stack>
          </form>
          {sent && <Typography color="success.main" mt={2}>Thank you! We’ll get back to you soon.</Typography>}
        </Paper>
      </Box>
    </Box>
  );
}

export default Contact; 