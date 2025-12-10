import { useState } from 'react';
import { useSwipeable } from "react-swipeable";

import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';


// // Function for incrementing the index.
// function incrementIndex(index, len){
//   console.log('Examination.jsx incrementIndex() is called...');
//   index = index + 1;
//   if (index >= len){
//     index = 0;
//   }

//   return index;
// }


// // Function for decrementing the index.
// function decrementIndex(index, len){
//   console.log('Examination.jsx decrementIndex() is called...');
//   index = index - 1;
//   if (index < 0){
//     index = len - 1;
//   }

//   return index;
// }


// Main function.
function Examination( wordDatas ) {

  console.log('Examination.jsx Examination() is called...');
  console.log('Examination.jsx Examination() wordDatas: ', wordDatas);

  const [hideAnswer, setHideAnswer] = useState(false)

  const [index, setIndex] = useState(0);  // Array index.
  console.log('Examination.jsx Examination() index: ', index);

  const len = wordDatas.wordDatas.current['shaffled_datas'].length;
  console.log('Examination.jsx Examination() len: ', len);

  let show_data = wordDatas.wordDatas.current['shaffled_datas'][index];
  console.log('show_data: ', show_data);


  // Function for incrementing index.
  const swipeRight = (i, l) => {
    console.log('Examination.jsx Examination() swipeRight() is called...');
    setIndex(wordDatas.wordDatas.current.incrementIndex(i, l));  // Call incrementIndex().
  }


  // Function for decrementing index.
  const swipeLeft = (i, l) => {
    console.log('Examination.jsx Examination() swipeLeft() is called...');
    setIndex(wordDatas.wordDatas.current.decrementIndex(i, l)); // Call decrementIndex().
  }


  const handleHideAnswer = () => {
    console.log('Examination.jsx Examination() handleHideAnswer() is called...');
    setHideAnswer(!hideAnswer);
  }


  // Swipe handler.
  const handlers = useSwipeable({
    onSwiped: (event) => {
      console.log('Examination.jsx Examination() handlers() is called...');
      console.log('Examination.jsx Examination() handlers() event: ', event);

      if (event.dir == 'Right'){
        console.log('Examination.jsx Examination() handlers() Swipe was Right...');
        swipeRight(index, len);  // Call swipeRight().
      } else if (event.dir == 'Left'){
        console.log('Examination.jsx Examination() handlers() Swipe was Left...');
        swipeLeft(index, len);  // Call swipeLeft().
      } else{
        console.log('Examination.jsx Examination() handlers() Swipe was neither Right nor Left...');
      }
    },
    delta: 20,
    preventScrollOnSwipe: true,
    trackMouse: true,
  });


  return (
    <Card variant="outlined" sx={{ width: 'auto', height: '100%', padding: 2}} {...handlers}>

      <Box sx={{ p: 2 }} >
          <Typography gutterBottom variant="h3" component="div">
            {show_data['origin']}
          </Typography>
      </Box>

      <Divider />

      {
        show_data['lexical_categories'].map((lexical_category) => (
          <Box sx={{ p: 2 }} >
            <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', p: 1 }}>
              <Typography gutterBottom variant="subtitle1" component="div">
                {lexical_category.category}
              </Typography>
              <Typography gutterBottom variant="h5" component="div" hidden={ hideAnswer } >
                {lexical_category.meaning.translated.join(", ")} 
              </Typography>
            </Stack>
            <Typography variant="h6" sx={{ color: 'text.secondary', whiteSpace: 'pre-line', paddingBottom: 1 }}>
              {lexical_category.meaning.examples.join("\n")}
            </Typography>

            <Divider />
          </Box>
        ))
      }

      <Divider />

      <Box sx={{ p: 2 }}>
        <Typography gutterBottom variant="body2">
          Move to another page
        </Typography>
        <Stack direction="row" spacing={1}>
          <Chip color="primary" label={hideAnswer?'Show Answer': 'Hide Answer'} size="big" onClick={ handleHideAnswer } />
          {/*<Chip label="Back" size="small" onClick={() => setIndex(decrementIndex(index, len))}/>*/}
        </Stack>
      </Box>
    </Card>
  );
}


export default Examination;

