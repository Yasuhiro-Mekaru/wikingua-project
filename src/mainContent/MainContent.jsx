import { useState, useRef } from 'react';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

import Nav from './navigation/Nav.jsx';
import ContentCard from './card/ContentCard.jsx';
import BottomNav from './bottom/BottomNav.jsx';
import Registration from './Registration.jsx';
import Examination from './Examination.jsx';
import Modification from './Modification.jsx';


// // Shaffle function.
// function shaffle(array) {
//   console.log('MainContent.jsx shaffle() is called...');
//   console.log('shaffled array: ', array);

//   let len = array.length;
//   // shaffle
//   while (len) {
//       let j = Math.floor( Math.random() * len );
//       let t = array[--len];
//       array[len] = array[j];
//       array[j] = t;
//   }
//   console.log('shaffled array: ', array);

//   return array;
// }



// Main function.
// Arg: props: Passed the value of page mode from App.jsx.
function MainContent(props) {
  console.log('MainContent.jsx MainContent() is called...');
  console.log('MainContent.jsx MainContent() props.mode: ', props.mode);

  // const [isAddPage, setIsAddPage] = useState(false);
  const wordDatas = useRef({index: 0});

  // ToDo
  // Retrieve data from DB through axion.
  // This data is temporary hard cording data.
  let datas = [
    {
      is_completed: false,  // Flag whether the user has completed.
      origin: "clear",  // The word in English.
      lexical_categories: [  // An array of part of speech objects. 
        {
          category: 'verb',
          meaning: {
            translated: ["綺麗にする"],  // Meanings in Japanese.
            examples: ["I cleaned my room yesterday."],  // Example sentenses in English.
          }
        },
        {
          category: 'adjective',
          meaning: {
            translated: ["綺麗な", "澄んだ"],
            examples: ["There is a bottle of clear water.", "The river has a clear water."],
          }
        },
        {
          category: 'adverb',
          meaning: {
            translated: ["綺麗に"],
            examples: ["I washed the dishes clear."],
          }
        }
      ],
    },
    {
      is_completed: false,
      origin: "apple",
      lexical_categories: [
        {
          category: 'noun',
          meaning: {
            translated: ["りんご"],
            examples: ["There are two apples on the table."],
          }
        }
      ],
    },
  ];
  console.log('MainContent.jsx MainContent() datas: ', datas);


  // Shaffle function.
  const shaffle = (array) => {
    console.log('MainContent.jsx MainContent() shaffle() is called...');

    let len = array.length;
    // shaffle
    while (len) {
        let j = Math.floor( Math.random() * len );
        let t = array[--len];
        array[len] = array[j];
        array[j] = t;
    }
    console.log('MainContent.jsx MainContent() shaffle() shaffled array: ', array);

    return array;
  }


  const incrementIndex = (index, len) => {
    console.log('MainContent.jsx MainContent() incrementIndex() is called...');
    index = index + 1;
    if (index >= len){
      index = 0;
    }
    wordDatas.current['index'] = index;
    console.log('MainContent.jsx MainContent() decrementIndex() wordDatas.current[index]: ', wordDatas.current['index']);
    return index;
  }


  const decrementIndex = (index, len) => {
    console.log('MainContent.jsx MainContent() decrementIndex() is called...');
    index = index - 1;
    if (index < 0){
      index = len - 1;
    }
    wordDatas.current['index'] = index;
    console.log('MainContent.jsx MainContent() decrementIndex() wordDatas.current[index]: ', wordDatas.current['index']);
    return index;
  }

  // Assign the shaffled array into a new variable.
  // const shaffled_datas = shaffle(datas);

  wordDatas.current['shaffled_datas'] = shaffle(datas);
  wordDatas.current['incrementIndex'] = incrementIndex;
  wordDatas.current['decrementIndex'] = decrementIndex;
  console.log('MainContent.jsx MainContent() wordDatas: ', wordDatas);

  return (
    <>
      <Container sx={{width: 'auto', height: '100%', padding: '0px'}} >
        {/*header*/}
        <Box sx={{width: 'auto', height: '10%'}} >
          <Nav props={ props.mode } />
        </Box>
        {/*main*/}
        <Box sx={{width: 'auto', height: '90%'}} >
          {(() => {
            if (props.mode == 'vocaburary') {
              // return <ContentCard datas={shaffled_datas} /> 
              return <ContentCard wordDatas={ wordDatas } /> 
            } else if (props.mode == 'registration') {
              return <Registration />
            } else if (props.mode == 'examination') {
              return <Examination wordDatas={ wordDatas } />
            } else if (props.mode == 'modification') {
              return <Modification wordDatas={ wordDatas } />
            }
          })()}
        </Box>
        {/*<Box sx={{width: 'auto', height: '10%'}} >
          <BottomNav />
        </Box>*/}
      </Container>
    </>
  )
}

export default MainContent
