import TextField from '@mui/material/TextField';
//import Stack from '@mui/material/Stack';


// This function returns a Textfield Component used to display the meaning.
// It is passed two props generated in the parent's component: a number and a function.
// The number is used in the "id" to identify the generated component.
// The function is used to handle the change happened by the user.
function ExampleTextField({props, exampleInputChange}) {
  console.log('ExampleTextField.jsx ExampleTextField() is called...');
  console.log('ExampleTextField.jsx ExampleTextField() props: ', props);

  // return (
  //   <Stack direction="row" spacing={1} >
  //     <TextField label="Example" variant="outlined" multiline minRows={2} sx={{width: '90%' }} />
  //   </Stack>
  // )

  return (
      <TextField label="Example" variant="outlined" multiline minRows={2} sx={{width: '90%' }} id={ `lexial${props.lexicalComp.current.num}-example${props.exampleComp.current.num}`}  onChange={exampleInputChange} />
  )
}

export default ExampleTextField
