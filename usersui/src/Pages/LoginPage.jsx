
import React, { useContext, useState } from 'react'
import Contextapi from "../Context/Contextapi"
import { login } from '../Apis/showapis'
import { useNavigate, useLocation } from 'react-router-dom'
import "../BookMyShow.css"

const LoginPage = () => {

  const { logindata, setlogindata } = useContext(Contextapi)

  const [loginformdata, setloginformdata] = useState({
    username: "",
    password: ""
  })

  const navigate = useNavigate()

  const location = useLocation()

  async function handle() {

    let data = await login(loginformdata)

    console.log("Login response =", data)

    if (!data || !data.accesToken) {

      alert("Login failed")

      return

    }

    setlogindata(data)

    const previouspage = location.state?.from

    if (previouspage) {

      navigate(previouspage, {
        state: {
          autoBook: true
        }
      })

    }

    else {

      navigate("/")

    }

  }

  return (

    <>
      <div className="bms-navbar">

        <div className="bms-logo">
          bookmyshow
        </div>

      </div>

      <div className="login-card">

        <h2>Welcome Back!</h2>

        <p className="bms-subheading">
          Login to continue booking your tickets.
        </p>

        <form onSubmit={(e) => {

          e.preventDefault()

          handle()

        }}>

          <label>Enter Username (Email)</label>

          <input
            type="text"
            value={loginformdata.username}
            onChange={(e) => setloginformdata({
              ...loginformdata,
              username: e.target.value
            })}
          />

          <label>Enter Password</label>

          <input
            type="password"
            value={loginformdata.password}
            onChange={(e) => setloginformdata({
              ...loginformdata,
              password: e.target.value
            })}
          />

          <button
            type="submit"
            className="bms-primary"
          >
            Login
          </button>

        </form>
              <button  onClick={() => navigate("/Register")}> register </button>
      </div>
    </>

  )

}

export default LoginPage
