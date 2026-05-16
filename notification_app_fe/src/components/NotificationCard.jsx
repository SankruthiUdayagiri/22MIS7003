import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import { format } from 'date-fns';
import EventIcon from '@mui/icons-material/Event';
import GradeIcon from '@mui/icons-material/Grade';
import WorkIcon from '@mui/icons-material/Work';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

const getIcon = (type) => {
  switch (type) {
    case 'Placement': return <WorkIcon sx={{ fontSize: 22 }} />;
    case 'Result': return <GradeIcon sx={{ fontSize: 22 }} />;
    case 'Event': return <EventIcon sx={{ fontSize: 22 }} />;
    default: return <EventIcon sx={{ fontSize: 22 }} />;
  }
};

const NotificationCard = ({ notification, isViewed, onClick }) => {
  const formattedDate = format(new Date(notification.Timestamp), "MMM dd, hh:mm a");

  return (
    <Card 
      onClick={onClick}
      elevation={0}
      sx={{ 
        cursor: 'pointer',
        opacity: isViewed ? 0.6 : 1,
        borderLeft: isViewed ? '1px solid rgba(255,255,255,0.08)' : `2px solid ${notification.Type === 'Placement' ? '#f59e0b' : notification.Type === 'Result' ? '#10b981' : '#0ea5e9'}`,
        position: 'relative',
        overflow: 'visible',
      }}
    >
      {!isViewed && (
        <Box 
          sx={{
            position: 'absolute',
            top: -4,
            right: -4,
            width: 12,
            height: 12,
            borderRadius: '50%',
            backgroundColor: '#f43f5e',
            boxShadow: '0 0 12px #f43f5e, 0 0 4px #fff'
          }}
        />
      )}
      <CardContent sx={{ p: '12px 16px !important', display: 'flex', alignItems: 'center', gap: 2 }}>
        
        {/* Icon Container */}
        <Box 
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            width: 42,
            height: 42,
            borderRadius: '50%',
            background: isViewed ? 'rgba(255,255,255,0.05)' : `linear-gradient(135deg, ${(theme) => theme.palette.typeColors[notification.Type]}20, transparent)`,
            color: theme => theme.palette.typeColors[notification.Type],
            flexShrink: 0,
          }}
        >
          {getIcon(notification.Type)}
        </Box>
        
        {/* Content Container */}
        <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
          <Box display="flex" alignItems="center" gap={1}>
            <Typography variant="body2" sx={{ fontWeight: 700, color: theme => theme.palette.typeColors[notification.Type], textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.7rem' }}>
              {notification.Type}
            </Typography>
            {!isViewed && (
              <Box display="flex" alignItems="center" sx={{ color: '#f43f5e', fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase' }}>
                <FiberManualRecordIcon sx={{ fontSize: 8, mr: 0.5 }} /> NEW
              </Box>
            )}
          </Box>
          <Typography variant="body1" component="div" sx={{ fontWeight: isViewed ? 400 : 500, color: '#fff', lineHeight: 1.3 }}>
            {notification.Message}
          </Typography>
        </Box>

        {/* Timestamp on right */}
        <Typography variant="caption" sx={{ color: 'text.secondary', flexShrink: 0, whiteSpace: 'nowrap' }}>
          {formattedDate}
        </Typography>

      </CardContent>
    </Card>
  );
};

export default NotificationCard;
