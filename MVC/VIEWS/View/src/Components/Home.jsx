import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
    const navigate = useNavigate();

    const handleClick = () => {
        localStorage.removeItem("creadet");
        navigate("/"); // navigate immediately after logout
    };

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("creadet"));
        if (!data) {
            navigate("/"); // redirect if not logged in
        }
    }, [navigate]);

    return (
        <div className="home-container">
            <h1>Home</h1>
            <button onClick={handleClick}>Logout</button>
        </div>
    );
};

export default Home;
