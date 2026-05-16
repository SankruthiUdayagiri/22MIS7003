import React, { useState } from 'react';
import { Container, Typography, Box, CircularProgress, Alert, Pagination } from '@mui/material';
import { useNotifications } from '../hooks/useNotifications';
import NotificationCard from '../components/NotificationCard';

const AllNotifications = () => {
  const [page, setPage] = useState(1);
  const limit = 10;
  
  const { data, loading, error, markAsViewed, isViewed } = useNotifications({ 
    page, 
    limit,
    notification_type: 'All'
  });

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 6 }}>
      <Box display="flex" justifyContent="space-between" alignItems="flex-end" mb={6}>
        <Typography variant="h5" component="h1" sx={{ color: '#fff', fontWeight: 700, letterSpacing: '-0.01em', mb: 0.5 }}>
          All Notifications
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
      
      {loading ? (
        <Box display="flex" justifyContent="center" my={8}>
          <CircularProgress color="primary" />
        </Box>
      ) : data.length === 0 ? (
        <Typography variant="body1" color="text.secondary" textAlign="left" mt={8}>
          No notifications found.
        </Typography>
      ) : (
        <Box display="flex" flexDirection="column" gap={2}>
          {data.map((notif) => (
            <NotificationCard
              key={notif.ID}
              notification={notif}
              isViewed={isViewed(notif.ID)}
              onClick={() => markAsViewed(notif.ID)}
            />
          ))}
          
          <Box display="flex" justifyContent="center" mt={6} mb={4}>
            <Pagination 
              count={5} 
              page={page} 
              onChange={(e, val) => setPage(val)} 
              color="primary" 
              size="large"
              sx={{ '& .MuiPaginationItem-root': { color: '#fff' } }}
            />
          </Box>
        </Box>
      )}
    </Container>
  );
};

export default AllNotifications;
