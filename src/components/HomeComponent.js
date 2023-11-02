import { React, useState, useEffect } from 'react';
import './componentsStyles/HomeComponent.css'

const HomeComponent = () => {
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
    <div>
      <h1 className='title'>{pageData.title.rendered}</h1>
      <div className="contentWrapper" dangerouslySetInnerHTML={{ __html: pageData.content.rendered }} />
    </div>
  );
};

export default HomeComponent;