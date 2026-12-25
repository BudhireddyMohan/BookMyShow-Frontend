
import React, { useContext } from 'react'
import Contextapi from "../Context/Contextapi"
import { useNavigate } from 'react-router-dom'
import "../BookMyShow.css"

function AboutMovie() {

  const { selectedmovie } = useContext(Contextapi)

  const nav = useNavigate()

  function fun() {
    nav("/ShowsPage")
  }

  return (

    <>
      <div className="bms-navbar">
        <div className="bms-logo">bookmyshow</div>
      </div>

      <div className="bms-container">

        <h2 className="bms-heading">
          Movie Details
        </h2>

        <div className="about-card">

          <img
            className="about-poster"
            src={selectedmovie.imageurl}
            alt={selectedmovie.moviename}
          />

          <div className="about-details">

            <h1>{selectedmovie.moviename}</h1>

            <p>{selectedmovie.description}</p>

            <button
              className="bms-primary"
              onClick={() => fun()}
            >
              Book Tickets
            </button>

          </div>

        </div>

      </div>
    </>

  )
}

export default AboutMovie
