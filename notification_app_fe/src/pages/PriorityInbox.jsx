import React, { useState, useMemo } from 'react';
import { Container, Typography, Box, Select, MenuItem, FormControl, InputLabel, CircularProgress, Alert } from '@mui/material';
import { useNotifications } from '../hooks/useNotifications';
import NotificationCard from '../components/NotificationCard';
import { sortPriority } from '../utils/prioritySort';

const PriorityInbox = () => {
  const [limit, setLimit] = useState(10);
  const [typeFilter, setTypeFilter] = useState('All');
  
  const { data, loading, error, markAsViewed, isViewed } = useNotifications({ 
    notification_type: typeFilter 
  });

  const displayData = useMemo(() => {
    if (!data) return [];
    const sorted = sortPriority(data);
    return sorted.slice(0, limit);
  }, [data, limit]);

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 6 }}>
      <Box 
        display="flex" 
        flexDirection={{ xs: 'column', sm: 'row' }} 
        justifyContent="space-between" 
        alignItems={{ xs: 'flex-start', sm: 'flex-end' }} 
        mb={6}
      >
        <Typography variant="h5" component="h1" sx={{ color: '#fff', fontWeight: 700, letterSpacing: '-0.01em', mr: 4, mb: { xs: 4, sm: 0.5 } }}>
          Priority Inbox
        </Typography>
        
        <Box display="flex" flexWrap="wrap">
          <FormControl size="small" sx={{ minWidth: 140, mr: 3, mb: { xs: 2, sm: 0 } }}>
            <InputLabel id="type-select-label" sx={{ color: 'text.secondary', fontSize: '0.85rem' }}>Filter Type</InputLabel>
            <Select
              labelId="type-select-label"
              value={typeFilter}
              label="Filter Type"
              onChange={(e) => setTypeFilter(e.target.value)}
              sx={{ fontSize: '0.85rem', height: 40 }}
            >
              <MenuItem value="All" sx={{ fontSize: '0.85rem' }}>All Types</MenuItem>
              <MenuItem value="Placement" sx={{ fontSize: '0.85rem' }}>Placement</MenuItem>
              <MenuItem value="Result" sx={{ fontSize: '0.85rem' }}>Result</MenuItem>
              <MenuItem value="Event" sx={{ fontSize: '0.85rem' }}>Event</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 120, mb: { xs: 2, sm: 0 } }}>
            <InputLabel id="limit-select-label" sx={{ color: 'text.secondary', fontSize: '0.85rem' }}>Top N</InputLabel>
            <Select
              labelId="limit-select-label"
              value={limit}
              label="Top N"
              onChange={(e) => setLimit(e.target.value)}
              sx={{ fontSize: '0.85rem', height: 40 }}
            >
              <MenuItem value={5} sx={{ fontSize: '0.85rem' }}>Top 5</MenuItem>
              <MenuItem value={10} sx={{ fontSize: '0.85rem' }}>Top 10</MenuItem>
              <MenuItem value={15} sx={{ fontSize: '0.85rem' }}>Top 15</MenuItem>
              <MenuItem value={20} sx={{ fontSize: '0.85rem' }}>Top 20</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
      
      {loading ? (
        <Box display="flex" justifyContent="center" my={8}>
          <CircularProgress color="primary" />
        </Box>
      ) : displayData.length === 0 ? (
        <Typography variant="body1" color="text.secondary" textAlign="left" mt={8}>
          No notifications found.
        </Typography>
      ) : (
        <Box display="flex" flexDirection="column" gap={2}>
          {displayData.map((notif) => (
            <NotificationCard
              key={notif.ID}
              notification={notif}
              isViewed={isViewed(notif.ID)}
              onClick={() => markAsViewed(notif.ID)}
            />
          ))}
        </Box>
      )}
    </Container>
  );
};

export default PriorityInbox;
