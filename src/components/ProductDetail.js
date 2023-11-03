import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getGenericApiCallById_element } from "../API/API";
import { jsonToObj } from "../utils/Utils";
import './componentsStyles/ProductDetail.css';

export const ProductDetail = () => {
    const [data, setData] = useState({});
    const [imageURL, setImageURL] = useState('');
    const { productId } = useParams();

    useEffect(() => {
        getGenericApiCallById_element("https://eisee-it.o3creative.fr/2023/groupe2/wp-json/wp/v2/product", productId)
            .then((res) => {
                const objData = jsonToObj(res);
                setData(objData);

                if (objData._embedded && objData._embedded['wp:featuredmedia']) {
                    setImageURL(objData._embedded['wp:featuredmedia'][0].source_url);
                } else if (objData.featured_media) {
                    getGenericApiCallById_element("https://eisee-it.o3creative.fr/2023/groupe2/wp-json/wp/v2/media", objData.featured_media)
                        .then((mediaRes) => {
                            const mediaObj = jsonToObj(mediaRes);
                            setImageURL(mediaObj.source_url);
                        });
                }
            })
            .catch((error) => {
                console.error("Error fetching product details:", error);
            });
    }, [productId]);

    return (
        <div className="product-detail-container">
            <h1 className="product-detail-title">{data.title && data.title.rendered}</h1>
            {imageURL && (
                <img
                    className="product-detail-image"
                    src={imageURL}
                    alt="Product Visual"
                />
            )}
            <div className="product-detail-info">
                <div
                    className="product-detail-content"
                    dangerouslySetInnerHTML={{ __html: data.content && data.content.rendered }}
                />
            </div>
        </div>
    );
};

export default ProductDetail;
