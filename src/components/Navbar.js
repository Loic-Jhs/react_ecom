import React, { useState } from 'react';
import './componentsStyles/Navbar.css';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { Link } from 'react-router-dom';

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <nav className="mobile-navbar">
            <div className="logo">
                <Link to="/" className="nav-logo">Goragaviga</Link>
            </div>

            <div className="nav-right-links">
                <Link to="/panier">
                    <IconButton className="icon-button icon-color">
                        <ShoppingCartIcon />
                    </IconButton>
                </Link>
                <Link to="/panier" className="nav-item connexion-link mobile-text">Mon Panier</Link>

                <Link to="/compte">
                    <IconButton className="icon-button icon-color">
                        <AccountCircleIcon />
                    </IconButton>
                </Link>
                <Link to="/compte" className="nav-item connexion-link mobile-text">Mon Compte</Link>
            </div>

            <IconButton color="inherit" onClick={toggleMenu} className="menu-icon">
                {isOpen ? <CloseIcon /> : <MenuIcon />}
            </IconButton>

            <div className={`nav-center-links ${isOpen ? 'open' : ''}`}>
                <ul className="nav-links">
                    <li><Link to="/categories" className="nav-item">Catégories</Link></li>
                    <li><Link to="/promotions" className="nav-item">Promotions</Link></li>
                </ul>
            </div>
        </nav>
    );
};
