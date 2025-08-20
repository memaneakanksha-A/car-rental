import React from 'react';
import {
  ImageList,
  ImageListItem,
  ImageListItemBar,
  Button,
  Box,
  Typography,
} from '@mui/material';

// Import local image (same for all cars for now)
import car1 from './car1.jpg';

const cars = [
  {
    name: 'Toyota Corolla',
    image: car1,
    price: '₹2,500/day',
    description: 'A reliable and fuel-efficient sedan.',
  },
  {
    name: 'Honda Civic',
    image: car1,
    price: '₹2,800/day',
    description: 'Smooth ride with premium interiors.',
  },
  {
    name: 'Ford Mustang',
    image: car1,
    price: '₹6,000/day',
    description: 'Powerful performance sports car.',
  },
  {
    name: 'Tesla Model 3',
    image: car1,
    price: '₹5,500/day',
    description: 'Electric drive with cutting-edge tech.',
  },
  {
    name: 'BMW 3 Series',
    image: car1,
    price: '₹4,500/day',
    description: 'Luxury feel with a sporty engine.',
  },
  {
    name: 'Audi A4',
    image: car1,
    price: '₹4,700/day',
    description: 'Elegant and responsive on the road.',
  },
];

const CarSection = () => {
  return (
    <Box sx={{ padding: 4 }}>
      <Typography
        variant="h4"
        align="center"
        sx={{ color: 'black', marginBottom: 4 }}
        fontWeight="bold"
      >
        Available Cars
      </Typography>

      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <ImageList sx={{ width: '80%', maxWidth: 1200 }} cols={3} gap={20}>
          {cars.map((car, index) => (
            <ImageListItem key={index}>
              <img
                src={car.image}
                alt={car.name}
                loading="lazy"
                style={{ borderRadius: '8px', width: '100%' }}
              />
              <ImageListItemBar
                title={
                  <Box>
                    <Typography variant="subtitle1" fontWeight="bold">
                      {car.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {car.description}
                    </Typography>
                    <Typography variant="body2" color="green" fontWeight="bold">
                      {car.price}
                    </Typography>
                  </Box>
                }
                actionIcon={
                  <Button
                    variant="contained"
                    color="primary"
                    size="small"
                    sx={{ marginRight: 1 }}
                  >
                    Book Now
                  </Button>
                }
                position="below"
                sx={{ textAlign: 'center', mt: 1 }}
              />
            </ImageListItem>
          ))}
        </ImageList>
      </Box>
    </Box>
  );
};

export default CarSection;
