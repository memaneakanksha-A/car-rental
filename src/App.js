// App.js
import React, { useState, useMemo } from 'react';
import { CssBaseline, ThemeProvider, createTheme, Box, Toolbar } from '@mui/material';

import Navbar from './components/Navbar';
import Home from './components/Home';
import Car from './components/Car';
import About from './components/About';
import Review from './components/Review';

function App() {
  const [mode, setMode] = useState('light');

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
        },
      }),
    [mode]
  );

  const toggleMode = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Navbar mode={mode} toggleMode={toggleMode} />

      {/* Padding to push content below fixed navbar */}
      <Toolbar />

      <Box id="home">
        <Home />
      </Box>
      <Box id="cars">
        <Car />
      </Box>
      <Box id="about">
        <About />
      </Box>
      <Box id="review">
        <Review />
      </Box>
    </ThemeProvider>
  );
}

export default App;
