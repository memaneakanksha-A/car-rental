import React from 'react';
import { Box, Typography } from '@mui/material';
import ReviewCard from './ReviewCard'; // ✅ if it's a default export


function ReviewsSection() {
  const reviews = [
    {
      name: 'Ayesha Khan',
      review: 'Smooth booking experience and clean car. Highly recommend!',
      rating: 5,
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    {
      name: 'Ali Raza',
      review: 'Affordable prices and great customer service.',
      rating: 4,
      avatar: 'https://randomuser.me/api/portraits/men/35.jpg',
    },
    {
      name: 'Sana Mir',
      review: 'Very flexible rental options. Will use again.',
      rating: 4.5,
      avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    },
  ];

  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', p: 4 }}>
      <Typography variant="h4" sx={{ width: '100%', mb: 3, textAlign: 'center', fontWeight:'bold'}}>
        What Our Customers Say
      </Typography>
      {reviews.map((r, index) => (
        <ReviewCard
          key={index}
          name={r.name}
          review={r.review}
          rating={r.rating}
          avatar={r.avatar}
        />
      ))}
    </Box>
  );
}

export default ReviewsSection;
