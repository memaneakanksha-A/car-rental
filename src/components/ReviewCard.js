import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Avatar,
  CardHeader,
  Rating,
} from '@mui/material';

// ReviewCard Component
function ReviewCard({ name, review, rating, avatar }) {
  return (
    <Card sx={{ maxWidth: 345, m: 2 }}>
      <CardHeader
        avatar={<Avatar src={avatar} alt={name} />}
        title={<Typography variant="h6">{name}</Typography>}
        subheader={<Rating value={rating} readOnly size="small" />}
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          "{review}"
        </Typography>
      </CardContent>
    </Card>
  );
}

export default ReviewCard;
