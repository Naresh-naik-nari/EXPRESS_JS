import { useState } from "react"
import { postLoginData } from "../Service/Api";  
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();
    const [inputData, setInputData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setInputData({ ...inputData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        postLoginData(inputData)
        .then(res => {
            if (res) {
                localStorage.setItem("creadet", JSON.stringify(res));
                navigate("/home");
            } else {
                alert("Login failed. Please check credentials.");
            }
        }).catch(err => {
            console.error("Login error:", err);
            alert("Server error. Try again later.");
        });
    };

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label htmlFor="email">Email</label>
                <input type="email" name="email" id="email" placeholder="Enter email.." onChange={handleChange} required />
                <label htmlFor="password">Password</label>
                <input type="password" name="password" id="password" placeholder="Enter password.." onChange={handleChange} required />
                <button type="submit">Submit</button>
            </form>
            <p>Don't have an account? <Link to={"/register"}>Sign Up!!</Link></p>
        </>
    );
};

export default Login;
