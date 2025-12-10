import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import AddCircleOutlineOutlinedIcon from '@mui/icons-material/AddCircleOutlineOutlined';
import AddBoxOutlinedIcon from '@mui/icons-material/AddBoxOutlined';
import Fab from '@mui/material/Fab'
import AddIcon from '@mui/icons-material/Add';
import NearMeIcon from '@mui/icons-material/NearMe';

import { useState, useEffect } from 'react';

import LexicalCategoryForm from './LexicalCategoryForm.jsx';



function LexicalCategoryTable(props) {
  console.log('LexicalCategoryTable.jsx LexicalCategoryTable() is called...');
  console.log('LexicalCategoryTable.jsx LexicalCategoryTable() props: ', props);

  const [lexicalComponent, setLexicalComponent] = useState([]);


  // This function is called at the time the component is loaded.
  // It set the numbers and passes the props to the Child Components.
  useEffect(() => {
    console.log('LexicalCategoryTable.jsx LexicalCategoryTable() useEffect() is called...');

    // Set States for the LexicalCategoryForm Component.
    setLexicalComponent([...lexicalComponent, <LexicalCategoryForm key={`lexical${props.props.lexicalComp.current.num}`} props={props.props} /> ]);
    props.props.addLexicalNumber();
  }, [])


  const addLexicalComponent = () => {
    console.log('Registration.jsx Registration() addLexicalComponent() is called...');
    setLexicalComponent([...lexicalComponent, <LexicalCategoryForm key={`lexical${props.props.lexicalComp.current.num}`} props={props.props} /> ]);
    props.props.addLexicalNumber();
  }



  return (
    <Box sx={{ p: 2 }} >
      {/*<LexicalCategoryForm addButtonClick={addLexicalComponent} />*/}

      <Box sx={{ p: 2, marginBottom: 1, border: '1px solid grey', borderRadius: 1 }} >
        <Stack spacing={2} >
          { lexicalComponent }
        </Stack>
      </Box>

      <Box sx={{display: "flex", alignItems: "center", justifyContent: "center"}} >
        <AddBoxOutlinedIcon onClick={ addLexicalComponent } />
      </Box>
    </Box>
  )
}

export default LexicalCategoryTable
