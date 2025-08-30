import React from 'react';
import {
  Box,
  Typography,
  Grid,
  Paper,
  Container,
  styled,
} from '@mui/material';
import {
  DriveEta, // Car icon
  Euro, // Money icon (or AttachMoney if preferred)
  CalendarMonth, // Calendar/Booking icon
  SupportAgent, // Support icon
} from '@mui/icons-material';

// Styled component for the feature cards with hover animation
const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-start', // Align content to the top
  alignItems: 'center', // Center items horizontally
  textAlign: 'center',
  cursor: 'pointer',
  borderRadius: theme.shape.borderRadius, // Use MUI's default border-radius
  transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-8px)', // Slightly less lift than before
    boxShadow: theme.shadows[8], // Medium shadow on hover
  },
}));

// Feature data with relevant icons for a car rental website
const features = [
  {
    title: 'Wide Vehicle Range',
    description: 'Economy se luxury tak, SUV se sedan tak, har safar ke liye gaadiyan uplabdh hain.', // Hindi translation
    icon: <DriveEta color="primary" sx={{ fontSize: 60, mb: 2 }} />, // Larger icon
  },
  {
    title: 'Transparent Pricing',
    description: 'Koi hidden charges nahi. Hamari rates saaf aur seedhi hain.', // Hindi translation
    icon: <Euro color="primary" sx={{ fontSize: 60, mb: 2 }} />, // Larger icon
  },
  {
    title: 'Easy Booking',
    description: 'Apni pasand ki gaadi kuch hi clicks mein book karein, online aur tez.', // Hindi translation
    icon: <CalendarMonth color="primary" sx={{ fontSize: 60, mb: 2 }} />, // Larger icon
  },
  {
    title: '24/7 Support',
    description: 'Apki madad ke liye hum hamesha uplabdh hain, din ho ya raat.', // Hindi translation
    icon: <SupportAgent color="primary" sx={{ fontSize: 60, mb: 2 }} />, // Larger icon
  },
];

const About = () => {
  return (
    <Container sx={{ py: 8 }}>
      <Typography
        variant="h3"
        fontWeight="bold"
        gutterBottom
        textAlign="center"
        color="text.primary" // Heading ka color black
        sx={{ mb: 6 }} // Margin bottom for spacing
      >
        About Us
      </Typography>

      <Grid container spacing={4} justifyContent="center">
        {features.map((feature, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <StyledPaper elevation={2}>
              {feature.icon}
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                {feature.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {feature.description}
              </Typography>
            </StyledPaper>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default About;