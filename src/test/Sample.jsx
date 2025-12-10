import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import './App.css'


function Sample() {

  console.log('Sample.jsx Sample() is called...');

  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  const [userPassword, setUserPassword] = useState("");

  // test 
  const [un, setUn] = useState("");
  const [up, setUp] = useState("");

  const moveToHome = (page) => {
  	console.log('Sample.jsx moveToHome() is called...');
  	navigate('/');
  }

  const getUserInfo = () => {
    console.log('Sample.jsx getUserInfo() is called...');

    let uName = userName;
    let uPswd = userPassword;

    console.log('user name: ', uName);
    console.log('password: ', uPswd);

    setUn(userName);
    setUp(userPassword);
  }

  return (
    <div>
      <h2> This is a sample input page</h2>

      <div>
        <label> user name: </label>
        <input type="text" value={userName} onChange={(event) => setUserName(event.target.value)} />
      </div>
      <div>
        <label> password: </label>
        <input type="text" value={userPassword} onChange={(event) => setUserPassword(event.target.value)} />
      </div>

      {/* Change Line */}
      <br />
      {/* Submit button */}
      <input type="button" value="Submit" onClick={()=>{getUserInfo()}}/>

      {/* Change Line */}
      <br />

      {/* Display the input values */}
      <p> {un} </p>
      <p> {up} </p>

      {/* Home button */}
      <input type="button" value="BackToHpme" onClick={()=>{moveToHome('/')}} />
    </div>
  )
}

export default Sample