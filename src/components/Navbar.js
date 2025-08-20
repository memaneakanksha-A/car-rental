// Navbar.js
import React from 'react';
import { AppBar, Toolbar, Button, Typography, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';

const NavButton = styled(Button)(({ theme }) => ({
  color: theme.palette.mode === 'dark' ? '#fff' : '#000',
  fontWeight: 600,
  marginLeft: theme.spacing(2),
  textTransform: 'none',
}));

const Navbar = ({ mode, toggleMode }) => {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AppBar position="fixed" elevation={0} sx={{ backgroundColor: mode === 'dark' ? '#111' : '#fff', color: mode === 'dark' ? '#fff' : '#000' }}>
      <Toolbar sx={{ maxWidth: 1200, mx: 'auto', width: '100%' }}>
        <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: 'bold', letterSpacing: 2 }}>
          Rento.
        </Typography>

        <NavButton onClick={() => scrollToSection('home')}>Home</NavButton>
        <NavButton onClick={() => scrollToSection('cars')}>Cars</NavButton>
        <NavButton onClick={() => scrollToSection('about')}>About</NavButton>
        <NavButton onClick={() => scrollToSection('review')}>Review</NavButton>

        <IconButton sx={{ ml: 2 }} onClick={toggleMode} color="inherit">
          {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
