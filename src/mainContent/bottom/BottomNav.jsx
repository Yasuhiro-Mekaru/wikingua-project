import * as React from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';

import KeyboardDoubleArrowRightIcon from '@mui/icons-material/KeyboardDoubleArrowRight';



function BottomNav() {

	return (
		<Box sx={{ width: '100%', height: '100%', padding: '2px' }}>
			<Stack direction="row" sx={{ height: '100%', alignItems: "center", justifyContent: "right"}}>
				<KeyboardDoubleArrowRightIcon style={{fontSize: '40px' }} />
			</Stack>
		</Box>
	);
}

export default BottomNav;