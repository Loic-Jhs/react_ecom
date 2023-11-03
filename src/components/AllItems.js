import {React, useState, useEffect} from 'react';
import './componentsStyles/AllItems.css'
import {redirect} from "react-router-dom";

const AllItems = () => {
    const [pageData, setPageData] = useState(null);

    useEffect(() => {
        fetch('https://eisee-it.o3creative.fr/2023/groupe2/wp-json/wp/v2/pages/149')
            .then(response => response.json())
            .then(data => {
                setPageData(data)
            });

    }, []);

    useEffect(() => {
        // Récupérer les éléments de classe dresses-img et ajouter un gestionnaire d'événements
        const dresses = document.getElementsByClassName('wc-block-components-product-image');
        // changement du lien de l'élement type <a> enfant de dresses /Boutiques/products/124
        for (let i = 0; i < dresses.length; i++) {
            dresses[i].children[0].href = "/Boutiques/products/124"

        }

        const bottoms_add = document.getElementsByClassName('wp-block-button__link');
        // ajouter un gestionnaire d'événements sur le bouton pour une redirection vers la page du produit
        const redirect = (id) => {
            window.location.href = "/Cart?ID=" + id;
        }
        for (let i = 0; i < bottoms_add.length; i++) {
            bottoms_add[i].addEventListener('click', () => {
                redirect(124)
            })
        }
    });


    if (!pageData) return <p>Chargement</p>

    return (
        <div>
            <h1 className='title'>{pageData.title.rendered}</h1>
            <div className="contentWrapper" dangerouslySetInnerHTML={{__html: pageData.content.rendered}}/>
        </div>
    );
};

export default AllItems;