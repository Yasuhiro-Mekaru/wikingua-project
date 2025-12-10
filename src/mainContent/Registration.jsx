import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import AddCircleOutlineOutlinedIcon from '@mui/icons-material/AddCircleOutlineOutlined';
import AddBoxOutlinedIcon from '@mui/icons-material/AddBoxOutlined';
import Fab from '@mui/material/Fab'
import AddIcon from '@mui/icons-material/Add';
import NearMeIcon from '@mui/icons-material/NearMe';

import { useState, useEffect, useRef } from 'react';

import LexicalCategoryTable from './LexicalCategoryTable.jsx';



function Registration() {
  console.log('Registration.jsx Registration() is called...');

  const meaningComp = useRef({num: 0});
  const exampleComp = useRef({num: 0});
  const lexicalComp = useRef({num: 0});

  const wordData = useRef({});
  const meaningDatas = useRef({});
  const exampleDatas = useRef({});
  const lexicalCategoryDatas = useRef({});


  // This function is called at the time the component is loaded.
  // It set the numbers and passes the props to the Child Components.
  useEffect(() => {
    console.log('Registration.jsx Registration() useEffect() is called...');
  }, [])


  const addMeaningNumber = () => {
    console.log('Registration.jsx Registration() addMeaningNumber() is called...');
    meaningComp.current.num += 1;
  }


  const addExampleNumber = () => {
    console.log('Registration.jsx Registration() addExampleNumber() is called...');
    exampleComp.current.num += 1;
  }


  const addLexicalNumber = () => {
    console.log('Registration.jsx Registration() addLexicalNumber() is called...');
    lexicalComp.current.num += 1;
  }



  // This function is used to handle the change enent happened in the meaning component.
  // It sets the "id" as the key and the "value" as the value of the object in the State.
  // It is passed to the Meaning Component. 
  const wordInputChange = (event) => {
    console.log('Registration.jsx Registration() wordInputChange() is called...');
    console.log('Registration.jsx Registration() wordInputChange() event: ', event);
    wordData.current[event.target.name] = event.target.value;
  }


  // This function is used to handle the change enent happened in the meaning component.
  // It sets the "id" as the key and the "value" as the value of the object in the State.
  // It is passed to the Meaning Component. 
  const meaningInputChange = (event) => {
    console.log('Registration.jsx Registration() meaningInputChange() is called...');
    console.log('Registration.jsx Registration() meaningInputChange() event: ', event);
    meaningDatas.current[event.target.id] = event.target.value;
  }


  // This function is used to handle the change enent happened in the Example Component.
  // It sets the "id" as the key and the "value" as the value of the object in the State.
  // It is passed to the Example Component. 
  const exampleInputChange = (event) => {
    console.log('Registration.jsx Registration() exampleInputChange() is called...');
    exampleDatas.current[event.target.id] = event.target.value;
  }


  const lexicalCategoryInputChange = (event) => {
    console.log('Registration.jsx Registration() lexicalCategoryInputChange() is called...');
    console.log('Registration.jsx Registration() lexicalCategoryInputChange() event.target.name: ', event.target.name);
    console.log('Registration.jsx Registration() lexicalCategoryInputChange() event.target.value: ', event.target.value);
    lexicalCategoryDatas.current[event.target.name] = event.target.value;
  }


  const postRegistrationData = () => {
    console.log('Registration.jsx Registration() postRegistrationData() is called...');
    console.log('Registration.jsx Registration() postRegistrationData() wordData: ', wordData);
    console.log('Registration.jsx Registration() postRegistrationData() meaningDatas: ', meaningDatas);
    console.log('Registration.jsx Registration() postRegistrationData() exampleDatas: ', exampleDatas);
    console.log('Registration.jsx Registration() postRegistrationData() lexicalCategoryDatas: ', lexicalCategoryDatas);

    const datas = {};
    const is_completed = false;
    const origin = wordData.current['word']; 
    const lexical_categories = []

    datas['is_completed'] = is_completed;
    datas['origin'] = origin;

    // // Todo Get the values in the lexicalCategoryDatas as an array.
    // // Create an object based on the number of the array elements.
    Object.keys(lexicalCategoryDatas.current).map((key) => {
      console.log('Registration.jsx Registration() postRegistrationData() key: ', key);
      let tempObj = {};
      let tempMeaningObj = {};
      let tempMeaningArray = [];
      let tempExampleArray = [];

      tempObj['category'] = lexicalCategoryDatas.current[key];

      Object.keys(meaningDatas.current).map((meaningData) => {

        if (meaningData.includes(key)) {
          console.log('Registration.jsx Registration() postRegistrationData() meaningData: ', meaningData);
          console.log('Registration.jsx Registration() postRegistrationData() value: ', meaningDatas.current[meaningData]);
          tempMeaningArray.push(meaningDatas.current[meaningData]);
        }
      })

      tempMeaningObj['translated'] = tempMeaningArray;

      Object.keys(exampleDatas.current).map((exampleData) => {

        if (exampleData.includes(key)) {
          console.log('Registration.jsx Registration() postRegistrationData() exampleData: ', exampleData);
          console.log('Registration.jsx Registration() postRegistrationData() value: ', exampleDatas.current[exampleData]);
          tempExampleArray.push(exampleDatas.current[exampleData]);
        }
      })

      tempMeaningObj['examples'] = tempExampleArray;

      tempObj['meaning'] = tempMeaningObj;

      lexical_categories.push(tempObj);
    });

    datas['lexical_categories'] = lexical_categories;

    console.log('Registration.jsx Registration() postRegistrationData() datas: ', datas);

    // Todo
    // Post the datas object to the web server.
    
  }


  const props = {
    meaningComp: meaningComp,
    exampleComp: exampleComp,
    lexicalComp: lexicalComp,
    addMeaningNumber: addMeaningNumber,
    addExampleNumber: addExampleNumber,
    addLexicalNumber: addLexicalNumber,
    meaningInputChange: meaningInputChange,
    exampleInputChange: exampleInputChange,
    lexicalCategoryInputChange: lexicalCategoryInputChange,
    lexicalCategoryDatas: lexicalCategoryDatas,
  };


  return (
    <Box sx={{ p: 2 }} >
      <Box sx={{ p: 2, marginBottom: 1, border: '1px solid grey', borderRadius: 1 }} >
        <Stack spacing={2} >
          <TextField label="Word" variant="outlined" sx={{width: '90%' }} name="word" onChange={ wordInputChange } />
        </Stack>
      </Box>

      <Box sx={{ p: 2, marginBottom: 1, border: '1px solid grey', borderRadius: 1 }} >
        <Stack spacing={2} >
          <LexicalCategoryTable props={props} />
        </Stack>
      </Box>
  
      <Box sx={{ position: 'fixed', bottom: 96, right: 16, zIndex: 1000 }}>
        <Fab color="primary" aria-label="add">
          <NearMeIcon onClick={ postRegistrationData } />
        </Fab>
      </Box>
    </Box>
  )
}

export default Registration
