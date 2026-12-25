
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../BookMyShow.css'

const Register = () => {

    const [register, setregister] = useState({
        name: "",
        email: "",
        phonenumber: "",
        password: ""
    })

    function handleingdata(value, field) {
        setregister((prev) => ({ ...prev, [field]: value }))
    }

    const navigate = useNavigate()

    async function registerfun() {
        try {
            const response = await fetch(
                "https://bookmyshow-backend-lb9y.onrender.com/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(register)
                }
            )

            const data = await response.json()

            console.log("Response:", data)

            if (response.ok) {
                window.alert("Registration successful")
                navigate("/")
            } else {
                window.alert("Registration failed: " + JSON.stringify(data))
            }

        } catch (error) {
            console.log("Registration error:", error)
            window.alert("Something went wrong. Please try again.")
        }
    }

    return (
        <div className="register-page">

            <div className="register-card">

                <div className="register-logo">
                    <span>book</span>my<span>show</span>
                </div>

                <h2>Create Account</h2>

                <p className="register-subtitle">
                    Join us and book your favourite movies!
                </p>

                <div className="register-form">

                    <div className="register-input-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={register.name}
                            onChange={(e) => handleingdata(e.target.value, "name")}
                        />
                    </div>

                    <div className="register-input-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={register.email}
                            onChange={(e) => handleingdata(e.target.value, "email")}
                        />
                    </div>

                    <div className="register-input-group">
                        <label>Phone Number</label>
                        <input
                            type="tel"
                            placeholder="Enter your phone number"
                            value={register.phonenumber}
                            onChange={(e) => handleingdata(e.target.value, "phonenumber")}
                        />
                    </div>

                    <div className="register-input-group">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Create a password"
                            value={register.password}
                            onChange={(e) => handleingdata(e.target.value, "password")}
                        />
                    </div>

                    <button
                        className="register-button"
                        onClick={registerfun}
                    >
                        Create Account
                    </button>

                </div>

                <div className="register-footer">
                    Already have an account?
                    <span onClick={() => navigate("/")}> Login</span>
                </div>

            </div>

        </div>
    )
}

export default Register
