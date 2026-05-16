import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <AppBar position="sticky">
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          <NotificationsActiveIcon sx={{ mr: 2, color: 'primary.main', filter: 'drop-shadow(0 0 8px rgba(139, 92, 246, 0.5))' }} />
          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{ flexGrow: 1, fontWeight: 800, letterSpacing: '-0.025em', cursor: 'pointer', color: '#fff' }}
            onClick={() => navigate('/')}
          >
            CampusFeed
          </Typography>

          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              onClick={() => navigate('/')}
              sx={{
                color: location.pathname === '/' ? '#fff' : 'text.secondary',
                backgroundColor: location.pathname === '/' ? 'rgba(255,255,255,0.05)' : 'transparent',
                borderRadius: 2,
                fontWeight: location.pathname === '/' ? 600 : 500,
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  color: '#fff'
                }
              }}
              disableRipple
            >
              Priority Inbox
            </Button>
            <Button
              onClick={() => navigate('/all')}
              sx={{
                color: location.pathname === '/all' ? '#fff' : 'text.secondary',
                backgroundColor: location.pathname === '/all' ? 'rgba(255,255,255,0.05)' : 'transparent',
                borderRadius: 2,
                fontWeight: location.pathname === '/all' ? 600 : 500,
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  color: '#fff'
                }
              }}
              disableRipple
            >
              All Notifications
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
