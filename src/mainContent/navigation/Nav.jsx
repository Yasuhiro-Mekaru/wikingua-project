import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import * as React from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';

import EditIcon from '@mui/icons-material/Edit';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import QuizIcon from '@mui/icons-material/Quiz';
import ChangeCircleIcon from '@mui/icons-material/ChangeCircle';
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';


function Nav(props) {
	console.log('Nav.jsx Nav() is called...');
	console.log('Nav.jsx Nav() props: ', props);


	// ToDo
	// Set the button to be disabled.
	//const [editButtonActive, setEditButtonActive] = useState(true);
	// if (props.props == 'modification') {
	// 	setEditButtonActive(false);
	// } else {
	// 	setEditButtonActive(true);
	// }

	// Navigation
	const navigate = useNavigate();


	const movePages = (page) => {
		console.log('Nav.jsx Nav() movePages() is called...');
		navigate(page);
	}


	return (
		<Box sx={{ width: '100%', height: '100%', padding: '2px' }}>
			<Container sx={{width: '100%', height: '100%'}}>
				<Stack direction="row" spacing={3} sx={{ height: '100%', alignItems: "center", justifyContent: "center"}}>
					<IconButton color="primary" aria-label="home" onClick={()=>{movePages('/vocaburary')}} >
						<HomeOutlinedIcon style={{fontSize: '30px' }} />
					</IconButton >
					<IconButton color="primary" aria-label="exam" onClick={()=>{movePages('/vocaburary/examination')}} >
						<QuizIcon style={{fontSize: '30px' }} />
					</IconButton >
					{/*<IconButton color="primary" aria-label="checkout" >
						<CheckCircleOutlineOutlinedIcon style={{fontSize: '30px' }} />
					</IconButton >*/}
					<IconButton color="primary" aria-label="edit" >
						<EditIcon style={{fontSize: '30px' }} onClick={()=>{movePages('/vocaburary/modification')}} />
					</IconButton >
					<IconButton color="primary" aria-label="add" onClick={()=>{movePages('/vocaburary/registration')}} >
						<AddCircleIcon style={{fontSize: '30px' }} />
					</IconButton >
				</Stack>
			</Container>
		</Box>
	);
}

export default Nav;

