import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import HomeIcon from '@mui/icons-material/Home';

/** 顶部导航栏 */
export const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #E5E7EB',
      }}
    >
      <Toolbar sx={{ minHeight: '56px !important' }}>
        {!isHome && (
          <IconButton
            edge="start"
            onClick={() => navigate(-1)}
            sx={{ color: '#4F46E5', mr: 1 }}
          >
            <ArrowBackIcon />
          </IconButton>
        )}
        <Typography
          variant="h6"
          sx={{
            flexGrow: 1,
            fontSize: '18px',
            fontWeight: 600,
            color: '#1F2937',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span style={{ color: '#4F46E5' }}>亲学报告</span>
        </Typography>
        <IconButton
          onClick={() => navigate('/')}
          sx={{ color: '#6B7280' }}
        >
          <HomeIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};
