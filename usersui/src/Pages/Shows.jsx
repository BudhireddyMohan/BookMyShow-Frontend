
import React, { useEffect, useState, useContext } from 'react'
import Contextapi from "../Context/Contextapi"
import { getshows } from '../Apis/showapis'
import { useNavigate } from 'react-router-dom'
import "../BookMyShow.css"

const Shows = () => {

  const { selectedmovie, shows, setshows } = useContext(Contextapi)

  const navige = useNavigate()

  // Local date
  function getTodayDate() {

    const today = new Date()

    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const day = String(today.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
  }

  // Selected date
  const [selecteddate, setselecteddate] = useState(getTodayDate())

  // Fetch shows whenever date or movie changes
  useEffect(() => {

    async function getshowsfun() {

      let data = await getshows(
        selectedmovie.movie_id,
        selecteddate
      )

      setshows(data)

      console.log("shows data= ", data)

    }

    if (selectedmovie?.movie_id && selecteddate) {
      getshowsfun()
    }

  }, [selecteddate, selectedmovie?.movie_id])

  // Functions
  function selectseatspagefun(showid) {
    navige(`/SelectSeatsPage/${showid}`)
  }

  return (

    <>
      <div className="bms-navbar">
        <div className="bms-logo">bookmyshow</div>
      </div>

      <div className="bms-container">

        <h2 className="bms-heading">
          {selectedmovie.moviename}
        </h2>

        <p className="bms-subheading">
          Select your preferred date and show
        </p>

        {/* Date Selection */}

        <div className="date-section">

          <label>Select Date</label>

          <input
            className="date-input"
            type="date"
            value={selecteddate}
            min={getTodayDate()}
            onChange={(e) => setselecteddate(e.target.value)}
          />

        </div>

        {/* Show List */}

        <h3 className="bms-heading">
          Available Shows
        </h3>

        <div>

          {shows.length === 0 ? (

            <p className="bms-subheading">
              No shows available for this date.
            </p>

          ) : (

            shows.map((item) => {

              return (

                <div className="show-card" key={item.show_id}>

                  <div className="show-info">

                    <h3>{item.theatername}</h3>

                    <p>{item.location}</p>

                    <p>{item.screenname}</p>

                    <p>
                      {item.startingtime} - {item.endingtime}
                    </p>

                    <p>₹ {item.price}</p>

                  </div>

                  <button
                    className="show-button"
                    onClick={() => selectseatspagefun(item.show_id)}
                  >
                    Select Seats
                  </button>

                </div>

              )

            })

          )}

        </div>

      </div>
    </>

  )
}

export default Shows
