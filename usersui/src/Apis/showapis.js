export const getmovies=async ()=>{

    try {
        let response=await fetch("https://bookmyshow-backend-lb9y.onrender.com/movies");
        return await response.json();

    } catch (e) {
        console.log(e);
    }

}

//http://localhost:8080/shows?movieId=3&city=anakapalle&date=2026-12-23

export const getshows=async (movieid,selecteddate)=>{
    try {

        //selecteddate="2026-12-23";

        let response = await fetch(
            `https://bookmyshow-backend-lb9y.onrender.com/shows?movieId=${movieid}&city=Hyderabad&date=${selecteddate}`
        );

        return await response.json();

    } catch (e) {
        console.log(e);
    }
}

export const getseats=async (showId)=>{
    try {
        let response=await fetch(`https://bookmyshow-backend-lb9y.onrender.com/shows/${showId}/seats`)
        return await response.json();
    } catch (error) {
        console.log(error);
    }
}

// {
//     "showId":"1",
//     "showSeatIds":[1,2]
// }

export const bookticket = async (selectedseats, showid, logindata) => {
    try {

     
        let obj = {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${logindata.accesToken}`,
                "Content-Type": "application/json"
            },

            body:  JSON.stringify({
    showId: `${showid}`,
    showSeatIds: selectedseats
          })
        };

        let response = await fetch("https://bookmyshow-backend-lb9y.onrender.com/user/bookTicket", obj);

        let data = await response.text();

        

        return data ? JSON.parse(data) : null;

    } catch (error) {
        console.log(error);
    }
}



export const login = async (loginformdata) => {
    try {
        let obj = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "Email": `${loginformdata.username}`,
                "password": `${loginformdata.password}`
            })
        };

        let response = await fetch(
    'https://bookmyshow-backend-lb9y.onrender.com/login',
    obj
);



let data = await response.json();
return data;


    } catch (error) {
        console.log("Login error:", error);
    }
}






export const getshowdetails= async (showId)=>{


  try {
        let response=await fetch(`https://bookmyshow-backend-lb9y.onrender.com/shows/${showId}`)
        return await response.json();
    } catch (error) {
        console.log(error);
    }

}



export default {getmovies,getshows,getseats,login};