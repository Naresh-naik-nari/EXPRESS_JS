import { useState } from "react";
import { postRegisterData } from "../Service/Api";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Register = () => {
    const navigate = useNavigate();
    const [inputData, setInputData] = useState({
        username: "",
        email: "",
        password: "",
        confirmpassword: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setInputData({ ...inputData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Password confirmation check
        if (inputData.password !== inputData.confirmpassword) {
            alert("Passwords do not match!");
            return;
        }

        postRegisterData(inputData)
            .then(res => {
                console.log("Registration success:", res);
                localStorage.setItem("creadet",JSON.stringify(res))
                navigate("/");
            })
            .catch(err => {
                console.error("Registration failed:", err);
                alert("Registration failed. Try again.");
            });
    };

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label htmlFor="username">UserName</label>
                <input type="text" name="username" id="username" placeholder="Enter username.." onChange={handleChange} required />

                <label htmlFor="email">Email</label>
                <input type="email" name="email" id="email" placeholder="Enter email.." onChange={handleChange} required />

                <label htmlFor="password">Password</label>
                <input type="password" name="password" id="password" placeholder="Enter password.." onChange={handleChange} required />

                <label htmlFor="confirmpassword">Confirm Password</label>
                <input type="password" name="confirmpassword" id="confirmpassword" placeholder="Confirm password.." onChange={handleChange} required />

                <button type="submit">Submit</button>
            </form>

            <p>Already have an account? <Link to={"/"}>Sign In!!</Link></p>
        </>
    );
};

export default Register;
