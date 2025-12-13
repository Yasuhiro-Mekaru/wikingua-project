import * as React from 'react';
import Box from '@mui/material/Box';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import RestoreIcon from '@mui/icons-material/Restore';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LocationOnIcon from '@mui/icons-material/LocationOn';

import Typography from '@mui/material/Typography';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';

function Footer() {
  const [value, setValue] = React.useState(0);

  return (     

    <AppBar position="fixed" color="primary" sx={{ width: '100%', height: '5%', top: 'auto', bottom: 0 }} >
      <Toolbar >
        <Typography variant="body1" color="inherit" align="center" width="100%">
            © 2025 Taijyu
          </Typography>
      </Toolbar >
    </AppBar >
  );
}


export default Footer;
