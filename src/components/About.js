import React from 'react';
import {
  Box,
  Typography,
  Grid,
  Paper,
  Container,
} from '@mui/material';
import aboutImage from './car1.jpg'; // Replace with your local image

const About = () => {
  return (
    <Container sx={{ py: 6 }}>
      <Grid container spacing={4} alignItems="center">
        {/* Image Side */}
        <Grid item xs={12} md={6}>
          <Box
            component="img"
            src={aboutImage}
            alt="About DriveEasy Rentals"
            sx={{
              width: '100%',
              borderRadius: 2,
              boxShadow: 3,
              objectFit: 'cover',
              maxHeight: 400,
            }}
          />
        </Grid>

        {/* Text Side */}
        <Grid item xs={12} md={6}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            About Us
          </Typography>

          <Typography variant="body1" color="textSecondary" paragraph>
            Welcome to <strong>DriveEasy Rentals</strong>, your go-to destination
            for premium and affordable car rentals. Whether you're planning a
            weekend getaway, business trip, or just need a ride, we've got the perfect
            vehicle for you.
          </Typography>

          <Grid container spacing={2}>
            {[
              {
                title: 'Wide Vehicle Range',
                description: 'Economy, premium, and SUV options available.',
              },
              {
                title: 'Best Pricing',
                description: 'Clear daily rates with no hidden charges.',
              },
              {
                title: 'Instant Booking',
                description: 'Reserve your ride online in under 2 minutes.',
              },
              {
                title: '24/7 Roadside Support',
                description: 'We’re with you on every mile of your journey.',
              },
            ].map((feature, index) => (
              <Grid item xs={12} sm={6} key={index}>
                <Paper elevation={2} sx={{ padding: 2, height: '100%' }}>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {feature.description}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
    </Container>
  );
};

export default About;
