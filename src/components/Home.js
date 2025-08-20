// import React, { useState, useMemo } from 'react';
// import {
//   AppBar,
//   Toolbar,
//   Typography,
//   Button,
//   Box,
//   IconButton,
//   CssBaseline,
// } from '@mui/material';
// import { styled, ThemeProvider, createTheme } from '@mui/material/styles';
// import Brightness4Icon from '@mui/icons-material/Brightness4';  // moon icon
// import Brightness7Icon from '@mui/icons-material/Brightness7';  // sun icon
// import bannerImage from './backg.avif';
// import {Link} from 'react-router-dom';

// // Styled Components
// const BannerContainer = styled(Box)(({ theme }) => ({
//   backgroundImage: `url(${bannerImage})`,
//   backgroundSize: 'cover',
//   backgroundPosition: 'center',
//   height: '80vh',
//   width: '100%',
//   position: 'relative',
//   display: 'flex',
//   flexDirection: 'column',
//   alignItems: 'center',
//   justifyContent: 'center',
//   textAlign: 'center',
//   '&::after': {
//     content: '""',
//     position: 'absolute',
//     top: 0,
//     right: 0,
//     bottom: 0,
//     left: 0,
//     backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.7)' : 'rgba(0,0,0,0.4)',
//     zIndex: 0,
//   },
// }));

// const TransparentAppBar = styled(AppBar)(({ theme }) => ({
//   backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.7)' : 'rgba(255,255,255,0.7)',
//   color: theme.palette.mode === 'dark' ? '#fff' : '#000',
//   boxShadow: 'none',
//   backdropFilter: 'blur(8px)',
//   transition: 'background-color 0.3s ease',
// }));

// const OverlayText = styled(Typography)(({ theme }) => ({
//   color: '#fff',
//   fontSize: '4rem',
//   fontWeight: 700,
//   zIndex: 1,
//   textShadow: '2px 2px 8px rgba(0,0,0,0.8)',
//   marginBottom: theme.spacing(4),
//   [theme.breakpoints.down('sm')]: {
//     fontSize: '2.5rem',
//     padding: '0 1rem',
//   },
// }));

// const NavButton = styled(Button)(({ theme }) => ({
//   color: theme.palette.mode === 'dark' ? '#fff' : '#000',
//   fontWeight: 600,
//   marginLeft: theme.spacing(2),
//   '&:hover': {
//     backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)',
//   },
// }));

// const ExploreButton = styled(Button)(({ theme }) => ({
//   zIndex: 1,
//   backgroundColor: '#ff6f61',
//   color: '#fff',
//   padding: '12px 36px',
//   fontSize: '1.2rem',
//   fontWeight: 600,
//   borderRadius: '30px',
//   boxShadow: '0 4px 15px rgba(255,111,97,0.5)',
//   textTransform: 'none',
//   '&:hover': {
//     backgroundColor: '#ff3b2e',
//     boxShadow: '0 6px 20px rgba(255,59,46,0.7)',
//   },
// }));

// function App() {
//   const [mode, setMode] = useState('light');

//   const theme = useMemo(
//     () =>
//       createTheme({
//         palette: {
//           mode,
//           ...(mode === 'light'
//             ? {
//                 background: {
//                   default: '#f5f5f5',
//                 },
//               }
//             : {
//                 background: {
//                   default: '#121212',
//                 },
//               }),
//         },
//       }),
//     [mode]
//   );

//   const toggleMode = () => {
//     setMode(prev => (prev === 'light' ? 'dark' : 'light'));
//   };

//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />
//       <Box>
//         {/* Transparent Navbar */}
//         <TransparentAppBar position="fixed" elevation={0}>
//           <Toolbar sx={{ maxWidth: 1200, mx: 'auto', width: '100%' }}>
//             <Typography
//               variant="h5"
//               sx={{
//                 flexGrow: 1,
//                 fontWeight: 'bold',
//                 letterSpacing: 2,
//                 color: theme.palette.mode === 'dark' ? '#fff' : '#000',
//               }}
//             >
//               Rento.
//             </Typography>
//            <Link to='/'><NavButton>Home</NavButton></Link> 
//            <Link to='/cars'><NavButton>Cars</NavButton></Link> 
//            <Link to='/about'><NavButton>About</NavButton></Link> 
//            <Link to='/contact'><NavButton>Contact</NavButton></Link> 
//            <Link to='/login'> <NavButton
//               variant="outlined"
//               sx={{
//                 borderColor: theme.palette.mode === 'dark' ? '#fff' : '#000',
//                 color: theme.palette.mode === 'dark' ? '#fff' : '#000',
//                 '&:hover': {
//                   backgroundColor: theme.palette.mode === 'dark' ? '#fff' : '#000',
//                   color: theme.palette.mode === 'dark' ? '#000' : '#fff',
//                 },
//               }}
//             >
//               Login
//             </NavButton>
//             </Link>

//             {/* Light/Dark mode toggle button */}
//             <IconButton
//               sx={{ ml: 2 }}
//               onClick={toggleMode}
//               color="inherit"
//               aria-label="toggle light/dark mode"
//             >
//               {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
//             </IconButton>
//           </Toolbar>
//         </TransparentAppBar>

//         {/* Banner Section */}
//         <BannerContainer>
//           <OverlayText>Reliable Rides, Anytime, Anywhere.</OverlayText>
//           <ExploreButton variant="contained" onClick={() => alert('Explore More clicked!')}>
//             Explore More
//           </ExploreButton>
//         </BannerContainer>
//       </Box>
//     </ThemeProvider>
//   );
// }

// export default App;


// src/components/Banner.js
import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import bannerImage from './backg.avif'; // Adjust path if needed

const BannerContainer = styled(Box)(({ theme }) => ({
  backgroundImage: `url(${bannerImage})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  height: '80vh',
  width: '100%',
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.7)' : 'rgba(0,0,0,0.4)',
    zIndex: 0,
  },
}));

const OverlayText = styled(Typography)(({ theme }) => ({
  color: '#fff',
  fontSize: '4rem',
  fontWeight: 700,
  zIndex: 1,
  textShadow: '2px 2px 8px rgba(0,0,0,0.8)',
  marginBottom: theme.spacing(4),
  [theme.breakpoints.down('sm')]: {
    fontSize: '2.5rem',
    padding: '0 1rem',
  },
}));

const ExploreButton = styled(Button)(({ theme }) => ({
  zIndex: 1,
  backgroundColor: '#ff6f61',
  color: '#fff',
  padding: '12px 36px',
  fontSize: '1.2rem',
  fontWeight: 600,
  borderRadius: '30px',
  boxShadow: '0 4px 15px rgba(255,111,97,0.5)',
  textTransform: 'none',
  '&:hover': {
    backgroundColor: '#ff3b2e',
    boxShadow: '0 6px 20px rgba(255,59,46,0.7)',
  },
}));

const Banner = () => {
  return (
    <BannerContainer>
      <OverlayText>Reliable Rides, Anytime, Anywhere.</OverlayText>
      <ExploreButton variant="contained" onClick={() => alert('Explore More clicked!')}>
        Explore More
      </ExploreButton>
    </BannerContainer>
  );
};

export default Banner;

