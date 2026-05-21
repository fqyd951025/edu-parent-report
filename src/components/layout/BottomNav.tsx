import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import HomeIcon from '@mui/icons-material/Home';
import AssessmentIcon from '@mui/icons-material/Assessment';
import TrackChangesIcon from '@mui/icons-material/TrackChanges';
import PersonIcon from '@mui/icons-material/Person';
import Paper from '@mui/material/Paper';

/** 底部导航栏 */
export const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const getActiveTab = (): number => {
    if (location.pathname === '/') return 0;
    if (location.pathname === '/reports') return 1;
    if (location.pathname.startsWith('/tracking')) return 2;
    if (location.pathname === '/login' || location.pathname === '/subscribe') return 3;
    return 0;
  };

  return (
    <Paper
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1100,
      }}
      elevation={3}
    >
      <BottomNavigation
        value={getActiveTab()}
        onChange={(_, newValue) => {
          const routes = ['/', '/reports', '/tracking', '/login'];
          navigate(routes[newValue]);
        }}
        sx={{
          height: '64px',
          '& .Mui-selected': {
            color: '#4F46E5 !important',
          },
          '& .MuiBottomNavigationAction-label': {
            fontSize: '12px',
            '&.Mui-selected': {
              fontSize: '12px',
            },
          },
        }}
      >
        <BottomNavigationAction label="首页" icon={<HomeIcon />} />
        <BottomNavigationAction label="报告" icon={<AssessmentIcon />} />
        <BottomNavigationAction label="追踪" icon={<TrackChangesIcon />} />
        <BottomNavigationAction label="我的" icon={<PersonIcon />} />
      </BottomNavigation>
    </Paper>
  );
};
