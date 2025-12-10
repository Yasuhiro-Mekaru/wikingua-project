import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import './App.css'


function Test() {

  console.log('Test.jsx Test() is called...');

  // Navigation
  const navigate = useNavigate();
  const moveToHome = (page) => {
  	console.log('Test.jsx moveToHome() is called...');
  	navigate('/');
  }

  // Objects to display step by step
  const datas = [
  	{
  		name: 'yasu',
  		age: 46
  	},
  	{
  		name: 'hiro',
  		age: 30
  	},
  	{
  		name: 'meka',
  		age: 10
  	},
  ];

  // let index = 0;
  // const [userDatas, setUserDatas] = useState(datas);
  // const [userData, setUserData] = useState(userDatas[index]);

  // // 
  // const increment = () => {
  // 	console.log('Test.jsx increment() is called...');

  // 	index += 1;
  // 	if (index >= 3){
  // 		index = 0;
  // 	}
  // 	console.log('Test.jsx increment() index: ', index);
  // 	setUserData(userDatas[index]);
  // }

  let i = 0;
  const [index, setIndex] = useState(i);

  const increment = (i) => {
  	console.log('Test.jsx increment() is called...');

  	i += 1;
  	if (i >= 3){
  		i = 0;
  	}
  }

  return (
    <div>
      <h2> This is a test page </h2>

      {/* Display user data step by step */}
      <div>
      	<p> {datas[index].name} </p>
      	<p> {datas[index].age} </p>
      	<input type="button" value="Next" onClick={() => setIndex((index) => index + 1)} />
      </div>


      {/* Home button */}
      <input type="button" value="BackToHpme" onClick={()=>{moveToHome('/')}} />
    </div>
  )
}

export default Test
