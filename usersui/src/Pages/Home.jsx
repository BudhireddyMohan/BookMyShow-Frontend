
import React, { useContext } from 'react'
import Contextapi from "../Context/Contextapi"
import { useNavigate } from 'react-router-dom'
import "../BookMyShow.css"

const Home = () => {

  const { logindata,movies, setselectedmovie } = useContext(Contextapi)

  const router = useNavigate()

  function selectedmoviefun(item) {
    setselectedmovie(item)
    router("/AboutMovie")
  }

  return (
    <>





      <div className="bms-navbar">
        <div className="bms-logo">bookmyshow</div>

        

               {!logindata.accesToken ? (
  <button className="bms-login" onClick={() => router("/LoginPage")}>
    Login/register
  </button>
) : null}


   <button onClick={()=>{
      router("/HistoryPage")
   }}>Get My Bookings</button>

      </div>

      <div className="bms-container">

        <h2 className="bms-heading">
          Recommended Movies
        </h2>

        <p className="bms-subheading">
          Book your favourite movie tickets today!
        </p>

        <br />

        <div className="movie-list">

          {movies.map((item) => {

            return (
              <div className="movie-item" key={item.movie_id}>

                <button
                  className="movie-button"
                  onClick={() => selectedmoviefun(item)}
                >

                  <img
                    className="movie-poster"
                    src={item.imageurl}
                    alt={item.moviename}
                  />

                  <div className="movie-details">

                    <h3>{item.moviename}</h3>

                    <p>{item.description}</p>

                  </div>

                </button>

              </div>
            )
          })}

        </div>
             <h5>Register Threater Contact Number 1234567890</h5>
      </div>
    </>
  )
}

export default Home




