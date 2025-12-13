import { useState } from 'react';
import { useSwipeable } from "react-swipeable";

import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';

import ChangeCircleOutlinedIcon from '@mui/icons-material/ChangeCircleOutlined';
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined';

import ConfirmDialog from './ConfirmDialog.jsx';



// Main function.
function Examination( wordDatas ) {
  console.log('Examination.jsx Examination() is called...');
  console.log('Examination.jsx Examination() wordDatas: ', wordDatas);

  const [hideAnswer, setHideAnswer] = useState(true)
  const [open, setOpen] = useState(false);

  const [index, setIndex] = useState(0);  // Array index.
  const len = wordDatas.wordDatas.current['shaffled_datas'].length;
  let show_data = wordDatas.wordDatas.current['shaffled_datas'][index];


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


  const handleDialogOpen = () => {
    setOpen(true);
  };

  const handleDialogClose = () => {
    setOpen(false);
  };

  const props = {
    open: open,
    handleDialogClose: handleDialogClose,
  }



  return (
    <Card variant="outlined" sx={{ width: 'auto', height: '100%', padding: 2}} {...handlers}>

      <ConfirmDialog props={ props } />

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
        {/*<Typography gutterBottom variant="body2">
          Move to another page
        </Typography>*/}
        <Stack direction="row" spacing={4}>
          {/*<Chip color="primary" label={hideAnswer?'Show Answer': 'Hide Answer'} size="big" onClick={ handleHideAnswer } />*/}
          {/*<Chip label="Back" size="small" onClick={() => setIndex(decrementIndex(index, len))}/>*/}
          <IconButton color="primary" aria-label="change" onClick={ handleHideAnswer }>
            <ChangeCircleOutlinedIcon style={{fontSize: '30px' }} />
          </IconButton >
          <IconButton color="primary" aria-label="check" onClick={ handleDialogOpen } >
            <CheckCircleOutlineOutlinedIcon style={{fontSize: '30px' }} />
          </IconButton >
        </Stack>
      </Box>
    </Card>
  );
}


export default Examination;

