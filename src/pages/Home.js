import { React, useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import {Footer} from "../components/Footer";
import './pagesStyles/Home.css'

const Home = () => {
    const [pageData, setPageData] = useState(null);

    useEffect(() => {
        fetch('https://eisee-it.o3creative.fr/2023/groupe2/wp-json/wp/v2/pages/141')
            .then(response => response.json())
            .then(data => {
                setPageData(data);
            });
    }, []);

    if (!pageData) return <p>Chargement</p>

    return (
        <div className='body'>
            <Navbar />
            <Footer />
            <h1 className='title'>{pageData.title.rendered}</h1>
            <div className="contentWrapper" dangerouslySetInnerHTML={{ __html: pageData.content.rendered }} />
        </div>
    );
};

export default Home;