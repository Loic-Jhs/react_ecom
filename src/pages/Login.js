import React, { useEffect, useState } from 'react';
import './pagesStyles/Login.css';
import {
    getTokenConnexion_element
} from "../API/API";
import { getCookie, setCookie } from '../utils/Cookies';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        getTokenConnexion_element(username, password)
            .then((res) => {
                try {
                    setCookie("token", res, 1);
                    if (getCookie("token") !== '') {
                        document.location.href = "/Boutiques";
                    }
                } catch (e) {
                    console.log(e);
                    setCookie("token", "", 1);
                    setError("Connection Error");
                }
            })
            .catch((e) => setError("Connection Error"));

    };

    return (
        <div>
            <Navbar />

            <div className="login-container">

                <div className="centered-content">
                    <h2>Login</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="input-container">
                            <div className="icon">
                                <span role="img" aria-label="User">👤</span>
                            </div>
                            <input
                                id="username"
                                type="text"
                                placeholder="Username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            ></input>
                        </div>
                        <div className="input-container">
                            <div className="icon">
                                <span role="img" aria-label="Lock">🔒</span>
                            </div>
                            <input
                                id="password"
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        {/* {<label htmlFor="remember-me">
              <input
                type="checkbox"
                id="remember-me"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember me
            </label>} */}

                        {error && (
                            <div className="error-message"> {/* Ajoutez une classe CSS pour personnaliser l'affichage */}
                                {error}
                            </div>
                        )}

                        <button type="submit">Login</button>
                    </form>
                    <p>Forgot your password? <a href="/forgot-password">Click here</a></p>
                    <p>New here? <a href="/signup">Sign Up</a></p>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Login;
