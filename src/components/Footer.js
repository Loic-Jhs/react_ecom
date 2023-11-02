import React from 'react';
import { Link } from 'react-router-dom';
import './componentsStyles/Footer.css';

export const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section about">
                    <h3>Goragaviga</h3>
                    <p>Nous offrons une large gamme de produits et services pour répondre à tous vos besoins. Merci de faire vos achats chez nous!</p>
                </div>
                <div className="footer-section links">
                    <h3>Liens Rapides</h3>
                    <ul>
                        <li><Link to="/categories">Catégories</Link></li>
                        <li><Link to="/promotions">Promotions</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                &copy; goragaviga.com | Conçu par Goragaviga Team
            </div>
        </footer>
    );
};
