import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import AddCircleOutlineOutlinedIcon from '@mui/icons-material/AddCircleOutlineOutlined';
import AddBoxOutlinedIcon from '@mui/icons-material/AddBoxOutlined';

import { useState, useEffect } from 'react';

import MeaningTextField from './MeaningTextField.jsx';
import ExampleTextField from './ExampleTextField.jsx'



function LexicalCategoryForm({ props }) {
  console.log('LexicalCategoryForm.jsx LexicalCategoryForm() is called...');
  console.log('LexicalCategoryForm.jsx LexicalCategoryForm() props: ', props.exampleComp.current.num);

  const [meaningComponent, setMeaningComponent] = useState([]);
  const [exampleComponent, setExampleComponent] = useState([]);


  // This function is called at the time the component is loaded.
  // It set the numbers and passes the props to the Child Components.
  useEffect(() => {
    console.log('LexicalCategoryForm.jsx LexicalCategoryForm() useEffect() is called...');
    
    if ('initialData' in props ) {
      console.log('LexicalCategoryForm.jsx LexicalCategoryForm() useEffect() if statement is called...');
      for (let i=0; i<props.initialData.meaningCompNumArray.length; i++) {
        setMeaningComponent([...meaningComponent, <MeaningTextField key={`meaning${props.meaningComp.current.num}`} props={props} meaningInputChange={props.meaningInputChange} /> ]);
        props.addMeaningNumber();
      }

      for (let i=0; i<props.initialData.exampleCompNumArray.length; i++) {
        setExampleComponent([...exampleComponent, <ExampleTextField key={`example${props.exampleComp.current.num}`} props={props} exampleInputChange={props.exampleInputChange} /> ]);
        props.addExampleNumber();
      }

    } else {
      console.log('LexicalCategoryForm.jsx LexicalCategoryForm() useEffect() else clause is called...');
      setMeaningComponent([...meaningComponent, <MeaningTextField key={`meaning${props.meaningComp.current.num}`} props={props} meaningInputChange={props.meaningInputChange} /> ]);
      props.addMeaningNumber();
      
      setExampleComponent([...exampleComponent, <ExampleTextField key={`example${props.exampleComp.current.num}`} props={props} exampleInputChange={props.exampleInputChange} /> ]);
      props.addExampleNumber();
    }

    // setMeaningComponent([...meaningComponent, <MeaningTextField key={`meaning${props.meaningComp.current.num}`} props={props} meaningInputChange={props.meaningInputChange} /> ]);
    // props.addMeaningNumber();
    
    // setExampleComponent([...exampleComponent, <ExampleTextField key={`example${props.exampleComp.current.num}`} props={props} exampleInputChange={props.exampleInputChange} /> ]);
    // props.addExampleNumber();
  }, [])


  const addMeaningComponent = () => {
    console.log('LexicalCategoryForm.jsx LexicalCategoryForm() addMeaningComponent() is called...');
  
    setMeaningComponent([...meaningComponent, <MeaningTextField key={`meaning${props.meaningComp.current.num}`} props={props} meaningInputChange={props.meaningInputChange} /> ]);
    props.addMeaningNumber();
  }


  const addExampleComponent = () => {
    console.log('LexicalCategoryForm.jsx LexicalCategoryForm() addExampleComponent() is called...');

    setExampleComponent([...exampleComponent, <ExampleTextField key={`example${props.exampleComp.current.num}`} props={props} exampleInputChange={props.exampleInputChange} /> ])
    props.addExampleNumber();
  }


  //const lexical_categories = ['Noun', 'Verb', 'Adjective', 'Adverb', 'Conjunction', 'Particle', 'Adposition'];
  const lexical_categories = [
    { value: 'Noun'}, 
    { value: 'Verb'}, 
    { value: 'Adjective'},
    { value: 'Adverb'},
    { value: 'Conjunction'},
    { value: 'Particle'},
    { value: 'Adposition'},
  ];

  return (
    <Box sx={{}} >
      <Stack spacing={2} >
        <TextField label="Lexical Category" variant="outlined" select sx={{ width: '50%' }} defaultValue="" name={`lexial${props.lexicalComp.current.num}`} id={`lexial${props.lexicalComp.current.num}`} onChange={props.lexicalCategoryInputChange} >
          {
            lexical_categories.map((category)=>(
              <MenuItem key={category.value} value={category.value} >
                { category.value }
              </MenuItem >
            ))
          }
        </TextField>
        <Stack spacing={1} >
          { meaningComponent }
          <Box sx={{display: "flex", alignItems: "right", justifyContent: "right"}} >
            <AddCircleOutlineOutlinedIcon onClick={() => addMeaningComponent()} />
          </Box>  
        </Stack>
        
        <Stack spacing={1} >
          { exampleComponent }
          <Box sx={{display: "flex", alignItems: "right", justifyContent: "right"}} >
            <AddCircleOutlineOutlinedIcon onClick={() => addExampleComponent()} />
          </Box>  
        </Stack>

      </Stack>
    </Box>
  )
}


export default LexicalCategoryForm
