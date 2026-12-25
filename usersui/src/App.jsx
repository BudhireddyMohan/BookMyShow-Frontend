import React, { useEffect, useState } from 'react'
import Home from './Pages/Home'
import Contextapi from './Context/Contextapi'
import { getmovies } from './Apis/showapis'
import {Routes,Route} from "react-router-dom"
import AboutMovie from './Pages/AboutMovie'
import Shows from './Pages/Shows'
import SelectSeats from './Pages/SelectSeats'
import LoginPage from './Pages/LoginPage'
import Booked from './Pages/Booked'
import HistoryPage from './Pages/HistoryPage'
import Register from './Pages/Register'

const App = () => {





const [logindata, setlogindata] = useState({});
const [selectedseats, setselectedseats] = useState([]);


const [movies,setmovies]=useState([]);
const [selectedmovie,setselectedmovie]=useState({});
const[shows,setshows]=useState([])
const [showseats,setshowseats]=useState([]);
const [bookedtickets,setbookedtickets]=useState([])



//use effects
useEffect(() => {

   async function getmoviedetails(){
   
       try {
       let  data=await getmovies();
        setmovies(data);
       } catch (e) {
        console.log(e);
       }

    }

getmoviedetails();

}, []);



  return (

    <div>   
  
<Contextapi.Provider value={{movies,setmovies,selectedmovie,setselectedmovie,shows,setshows,showseats,setshowseats,selectedseats,setselectedseats,logindata,setlogindata,bookedtickets,setbookedtickets}}>


 

  <Routes>
    <Route index element={ <Home/>}></Route> 
     <Route path="/AboutMovie" element={<AboutMovie/>}/>
     <Route path="/Register" element={<Register/>}/>
     <Route path='/ShowsPage' element={<Shows/>}></Route>
     <Route path='/SelectSeatsPage/:showid' element={<SelectSeats/>}></Route>
     <Route path='/LoginPage' element={<LoginPage/>}></Route>
     <Route path='/Booked' element={<Booked/>}></Route>
     <Route path='/HistoryPage' element={<HistoryPage/>}></Route>
  </Routes>

</Contextapi.Provider>



    </div>
  )
}

export default App