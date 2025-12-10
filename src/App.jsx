import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';

//import './App.css';
import Footer from './footer/Footer.jsx';
import Header from './header/Header.jsx';
import MainContent from './mainContent/MainContent.jsx';



function App(props) {
  console.log('App.jsx App() is called...');
  console.log('App.jsx App() props.mode: ', props.mode);


  return (
    <>
      <Container sx={{width: '100%', height: '100vh', padding: '0px'}} >
        <Box sx={{width: 'auto', height: '10%'}} >
          <Header />
        </Box>
        <Box sx={{width: 'auto', height: '80%'}} >
          <MainContent mode={props.mode}/>
        </Box>
        <Box sx={{width: 'auto', height: '10%'}} >
          <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0 }} elevation={3}>
            <Footer />
          </Paper>
        </Box>
      </Container>
    </>
  )
}

export default App
