
import React, { useContext } from 'react'
import Contextapi from "../Context/Contextapi"
import "../BookMyShow.css"

const Booked = () => {

  const { bookedtickets } = useContext(Contextapi)

  console.log("booking result", bookedtickets)

  return (

    <>
      <div className="bms-navbar">
        <div className="bms-logo">bookmyshow</div>
      </div>

      <div className="bms-container">

        <div className="ticket-card">

          {bookedtickets && (

            <>

              <div style={{ textAlign: "center" }}>

                <h2 style={{ color: "#1dbf73" }}>
                  ✓ Booking Confirmed
                </h2>

                <p className="bms-subheading">
                  Your movie tickets are booked!
                </p>

              </div>

              <div className="ticket-info">

                <img
                  className="ticket-poster"
                  src={bookedtickets.url}
                  alt="Movie poster"
                />

                <div className="ticket-details">

                  <h2>{bookedtickets.moviename}</h2>

                  <p>{bookedtickets.status}</p>

                  <p>
                    Total Amount: ₹{bookedtickets.totalAmount}
                  </p>

                  <p>
                    {bookedtickets.theaterName}
                  </p>

                  <p>
                    {bookedtickets.location}
                  </p>

                  <p>
                    {bookedtickets.screenName}
                  </p>

                </div>

              </div>

              <hr />

              <br />

              <h3>Your Seats</h3>

              <div className="ticket-seats">

                {bookedtickets.bookingseats?.map((items, index) => (

                  <div
                    className="ticket-seat"
                    key={index}
                  >

                    {items.rowAlphabit}
                    {items.seatNumber}

                    {" "}

                    {items.category}

                  </div>

                ))}

              </div>

            </>

          )}

        </div>

      </div>

    </>

  )

}

export default Booked
