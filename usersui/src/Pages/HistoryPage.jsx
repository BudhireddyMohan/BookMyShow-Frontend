
import React, { useEffect, useState, useContext } from 'react'
import Contextapi from '../Context/Contextapi'

const HistoryPage = () => {

  const { logindata } = useContext(Contextapi)

  const [bookinghistory, setbookinghistory] = useState([])

  useEffect(() => {

    async function historyfun() {

      console.log("logintoken ", logindata.accesToken)

      let obj = {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${logindata.accesToken}`,
          "Content-Type": "application/json"
        }
      }

      let response = await fetch(
        'http://localhost:8080/user/bookingHistory',
        obj
      );

      let data = await response.json();

      setbookinghistory(data);

      console.log(data);

    }

    if (logindata?.accesToken) {
      historyfun();
    }

  }, [logindata?.accesToken]);


  return (
    <div>

      <div className="bms-navbar">
        <div className="bms-logo">bookmyshow</div>
      </div>

      <div className="bms-container">

        {bookinghistory.map((items, index) => (

          <div className="ticket-card" key={index}>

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
                src={items.url}
                alt="Movie poster"
              />

              <div className="ticket-details">

                <h2>{items.moviename}</h2>

                <p>{items.status}</p>

                <p>
                  Total Amount: ₹{items.totalAmount}
                </p>

                <p>{items.theaterName}</p>

                <p>{items.location}</p>

                <p>{items.screenName}</p>

              </div>

            </div>

            <hr />

            <br />

            <h3>Your Seats</h3>

            <div className="ticket-seats">

              {items.bookingseats?.map((seat, seatindex) => (

                <div
                  className="ticket-seat"
                  key={seatindex}
                >

                  {seat.rowAlphabit}
                  {seat.seatNumber}

                  {" "}

                  {seat.category}

                </div>

              ))}

            </div>

          </div>

        ))}

      </div>

    </div>
  )
}

export default HistoryPage
