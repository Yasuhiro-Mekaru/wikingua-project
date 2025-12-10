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
//   console.log('ContentCard.jsx incrementIndex() is called...');
//   index = index + 1;
//   if (index >= len){
//     index = 0;
//   }

//   return index;
// }


// // Function for decrementing the index.
// function decrementIndex(index, len){
//   console.log('ContentCard.jsx decrementIndex() is called...');
//   index = index - 1;
//   if (index < 0){
//     index = len - 1;
//   }

//   return index;
// }


// Main function.
function ContentCard( wordDatas ) {

  console.log('ContentCard.jsx ContentCard() is called...');
  console.log('ContentCard.jsx ContentCard() wordDatas: ', wordDatas);

  const [index, setIndex] = useState(0);  // Array index.
  console.log('ContentCard.jsx ContentCard() index: ', index);

  const len = wordDatas.wordDatas.current['shaffled_datas'].length;
  console.log('ContentCard.jsx ContentCard() len: ', len);

  let show_data = wordDatas.wordDatas.current['shaffled_datas'][index];
  console.log('show_data: ', show_data);


  // Function for incrementing index.
  const swipeRight = (i, l) => {
    console.log('ContentCard.jsx ContentCard() swipeRight() is called...');
    setIndex(wordDatas.wordDatas.current.incrementIndex(i, l));  // Call incrementIndex().
  }


  // Function for decrementing index.
  const swipeLeft = (i, l) => {
    console.log('ContentCard.jsx ContentCard() swipeLeft() is called...');
    setIndex(wordDatas.wordDatas.current.decrementIndex(i, l)); // Call decrementIndex().
  }


  // Swipe handler.
  const handlers = useSwipeable({
    onSwiped: (event) => {
      console.log('ContentCard.jsx ContentCard() handlers() is called...');
      console.log('ContentCard.jsx ContentCard() handlers() event: ', event);

      if (event.dir == 'Right'){
        console.log('ContentCard.jsx ContentCard() handlers() Swipe was Right...');
        swipeRight(index, len);  // Call swipeRight().
      } else if (event.dir == 'Left'){
        console.log('ContentCard.jsx ContentCard() handlers() Swipe was Left...');
        swipeLeft(index, len);  // Call swipeLeft().
      } else{
        console.log('ContentCard.jsx ContentCard() handlers() Swipe was neither Right nor Left...');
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
              <Typography gutterBottom variant="h5" component="div">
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

      {/*<Divider />

      <Box sx={{ p: 2 }}>
        <Typography gutterBottom variant="body2">
          Move to another page
        </Typography>
        <Stack direction="row" spacing={1}>
          <Chip color="primary" label="Forward" size="small" onClick={() => setIndex(incrementIndex(index, len))} />
          <Chip label="Back" size="small" onClick={() => setIndex(decrementIndex(index, len))}/>
        </Stack>
      </Box>*/}
    </Card>
  );
}


export default ContentCard;





