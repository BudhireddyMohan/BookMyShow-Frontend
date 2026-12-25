
import React, {
  useContext,
  useEffect,
  useRef,
  useState
} from 'react'

import Contextapi from "../Context/Contextapi"
import {
  useNavigate,
  useParams,
  useLocation
} from 'react-router-dom'

import {
  getseats,
  bookticket,
  getshowdetails
} from '../Apis/showapis'

import "../BookMyShow.css"

const SelectSeats = () => {

  const {
    showseats,
    setshowseats,
    selectedseats,
    setselectedseats,
    logindata,
    setbookedtickets
  } = useContext(Contextapi)

  const [selectedshow, setselectedshow] = useState({})
  const [amount, setamount] = useState(0)

  const { showid } = useParams()

  const navigate = useNavigate()

  const location = useLocation()

  const bookingStarted = useRef(false)

  // Get seats and show details

  useEffect(() => {

    async function getseatsfun() {

      let data = await getseats(showid)

      setshowseats(data)

      console.log(data)

      let data2 = await getshowdetails(showid)

      setselectedshow(data2)

    }

    getseatsfun()

  }, [])

  // Seat selection

  function handleselectingseat(show_seat_id, category) {

    if (category == "NORMAL") {
      setamount(amount + selectedshow.price + 50)
    }

    if (category == "PREMIUM") {
      setamount(amount + selectedshow.price + 100)
    }

    setselectedseats(prev => {

      if (prev.includes(show_seat_id)) {

        return prev.filter(id => id !== show_seat_id)

      }

      return [...prev, show_seat_id]

    })

  }

  // Booking function

  async function BookTicket() {

    console.log("Login data =", logindata)

    if (!logindata || !logindata.accesToken) {

      navigate("/LoginPage", {
        state: {
          from: location.pathname
        }
      })

      return

    }

    if (selectedseats.length === 0) {

      alert("Please select seats")

      return

    }

    let data = await bookticket(
      selectedseats,
      showid,
      logindata
    )

    if (data != null) {

      setbookedtickets(data)

      navigate("/Booked")

    }

    else {

      window.alert("payment failed")

      navigate("/")

    }

  }

  // Automatic booking after login

  useEffect(() => {

    if (
      location.state?.autoBook &&
      logindata?.accesToken &&
      !bookingStarted.current
    ) {

      bookingStarted.current = true

      navigate(location.pathname, {
        replace: true,
        state: null
      })

      BookTicket()

    }

  }, [location.state, logindata])

  console.log("selectedshow", selectedshow)

  return (

    <>
      <div className="bms-navbar">
        <div className="bms-logo">bookmyshow</div>
      </div>

      <div className="bms-container">

        <h2 className="bms-heading">
          Select Your Seats
        </h2>

        <div className="show-details-card">

          <h2>{selectedshow.moviename}</h2>

          <p>Screen: {selectedshow.screenname}</p>

          <p>Start: {selectedshow.startingtime}</p>

          <p>End: {selectedshow.endingtime}</p>

          <p>Ticket Price: ₹{selectedshow.price}</p>

        </div>

        {/* Screen */}

        <div style={{
          textAlign: "center",
          margin: "35px 0"
        }}>

          <div style={{
            borderTop: "5px solid #aaa",
            borderRadius: "50%",
            width: "65%",
            margin: "auto",
            padding: "15px"
          }}>
            SCREEN
          </div>

        </div>

        {/* Seat Selection */}

        <h3 className="bms-heading">
          Choose Your Seats
        </h3>

        <div className="seat-grid">

          {showseats.map((item) => {

            const isSelected = selectedseats.includes(
              item.show_seat_id
            )

            const isBooked = item.status !== "AVAILABLE"

            return (

              <React.Fragment key={item.show_seat_id}>

                <button
                  disabled={isBooked}
                  className={`seat-button ${
                    isBooked
                      ? "booked"
                      : isSelected
                        ? "selected"
                        : ""
                  }`}
                  onClick={() => handleselectingseat(
                    item.show_seat_id,
                    item.category
                  )}
                >

                  {item.rowAlphabit}
                  {item.seatnumber}

                </button>

              </React.Fragment>

            )

          })}

        </div>

        {/* Seat Information */}

        <div className="show-details-card">

          <p>
            <span style={{ color: "#1dbf73" }}>●</span>
            {" "}Selected Seats
          </p>

          <p>
            <span style={{ color: "#aaa" }}>●</span>
            {" "}Booked Seats
          </p>

          <p>
            <span style={{ color: "#777" }}>●</span>
            {" "}Available Seats
          </p>

        </div>

        {/* Booking */}

        <div className="booking-bar">

          <div>

            <h3>₹ {amount}</h3>

            <p>{selectedseats.length} Seats Selected</p>

          </div>

          <button
            className="bms-primary"
            onClick={() => BookTicket()}
          >
            Book Tickets
          </button>

        </div>

      </div>

    </>

  )

}

export default SelectSeats
