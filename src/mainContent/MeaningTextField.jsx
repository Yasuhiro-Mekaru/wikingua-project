import { useState, useEffect } from 'react';

import TextField from '@mui/material/TextField';


// This function returns a Textfield Component used to display the meaning.
// It is passed two props generated in the parent's component: a number and a function.
// The number is used in the "id" to identify the generated component.
// The function is used to handle the change happened by the user.
function MeaningTextField({props, meaningInputChange}) {
  console.log('MeaningTextField.jsx MeaningTextField() is called...');
  console.log('MeaningTextField.jsx MeaningTextField() props: ', props);

  return (
    <TextField label="Meaning" variant="outlined"　sx={{width: '90%' }} id={ `lexial${props.lexicalComp.current.num}-meaning${props.meaningComp.current.num}`}  onChange={meaningInputChange} />
  )
}

export default MeaningTextField
