import React, {useEffect, useState} from 'react';
import './pagesStyles/Api.css';
import {
    getItemsProductAPI_element,
    getTokenConnexion_element,
    ProductAPI_element,
    getGenericApiCallById_element,
    validePayment_element, getWooCommerce, getWooCommerceById, setWooCommerce
} from "../API/API";
import {jsonToObj} from "../utils/Utils";
import {setCookie, getCookie, deleteCookie} from "../utils/Cookies"
import {Navbar} from "../components/Navbar";
import {Footer} from "../components/Footer";

/**
 * page de test des API
 * @returns {Element}
 * @constructor
 */
export const Api = () => {
    const [print, setPrint] = useState(JSON.stringify({}));
    const [ID, setID] = useState(0);
    const [ID_list, setID_list] = useState("[]");
    const [Data, setData] = useState({});
    const [token, setToken] = useState("")
    const [apiValidePaymentResponse, setApiValidePaymentResponse] = useState("")

     getTokenConnexion_element("client", "*dISYkpIx8rKoP&0xKlUUGaC").then((res) => {
             try {
                 console.log(res)
                 setCookie("token", res, 1);
             } catch (e) {
                 console.log(e)
                 setCookie("token", "", 1);
             }
         }
     );

    useEffect(
        () => {
            setToken(getCookie("token"));
        },
        []
    );

    const onclickDeleteToken = () => {
        deleteCookie("token");
        setToken(getCookie("token"));
    }

    const onclickVerifyPayment = (cardNumber, cardExpirationDate, cardCvx) => {
        validePayment_element(cardNumber, cardExpirationDate, cardCvx).then((res) => {
            try {
                setApiValidePaymentResponse(JSON.stringify(res));
            } catch (e) {
                setApiValidePaymentResponse(JSON.stringify(e));
            }
        });
    }

    const onclickClearValidePayment = () => {
        setApiValidePaymentResponse("");
    }


    const onclick = (value) => {
        if (value === "all") {
            ProductAPI_element().then((res) => {
                setPrint(JSON.stringify({responce: res}));
                setID(res[0].id)
                const tablestrindID = "[" + res.map((item) => item.id) + "]";
                setID_list(tablestrindID);
                setData(jsonToObj(res));
            });
        } else if (value === "test") {
            getGenericApiCallById_element("https://eisee-it.o3creative.fr/2023/groupe2/wp-json/wp/v2/product","124").then((res) => {
                setPrint(JSON.stringify({responce: res}));
                setID("");
                setID_list("[]")
                setData(jsonToObj(res));
            });
        } else if (value === "woo") {
            getWooCommerce().then((res) => {
                setPrint(JSON.stringify({responce: res}));
                setID("");
                setID_list("[]")
                setData(jsonToObj(res));
            });
        } else if (value === 168) {
            getWooCommerceById(168).then((res) => {
                setPrint(JSON.stringify({responce: res}));
                setID("");
                setID_list("[]")
                setData(jsonToObj(res));
            });
        }else if (value === "setwoo") {
            setWooCommerce();
        } else {
            getItemsProductAPI_element(value).then((res) => {
                setPrint(JSON.stringify({responce: res}));
                setID(res.id);
                setID_list("[]")
                setData(jsonToObj(res));
            });
        }

        if ((value !== "all") && (value !== "test")) {
            console.log(Data.id)
            console.log(Data)
        } else {
            console.log(Data)
        }
    }



    // const data = JSON.parse(getItemsProductAPI_element(124).then((res) => {
    //     try{
    //         return JSON.stringify(res);
    //     }catch(e) {
    //         return e;
    //     }
    // }));
    //
    // console.log(data)

    return (
        <div className="ClassAPI">
            <Navbar/>
            <main className="ClassAPI_main">
                <h1 className="ClassAPI_title">API</h1>
                <p className="ClassAPI_Token"> Token: <button onClick={() => onclickDeleteToken()}>Delete token</button>
                    <div className="ClassAPI_Token_div">{token}</div>
                </p>
                <hr/>
                <br/>
                <p className="ClassAPI_ValidePayment"> Valide Payment: <button onClick={() => onclickVerifyPayment("1234567891234567", "12/22", "123")}>Test Payment 1234567891234567</button> <button onClick={() => onclickClearValidePayment()}>Clear</button>
                    <div className="ClassAPI_ValidePayment_div">{apiValidePaymentResponse}</div>
                </p>
                <hr/>
                <br/>
                <div className="button-block">
                    <button onClick={() => onclick(117)}>Get items 117</button>
                    <button onClick={() => onclick(105)}>Get items 105</button>
                    <button onClick={() => onclick(124)}>Get items 124</button>
                    <button onClick={() => onclick("all")}>Get All items</button>
                    <button onClick={() => onclick("woo")}>woo</button>
                    <button onClick={() => onclick(168)}>Get Orders 168</button>
                    <button onClick={() => onclick("setwoo")}>Set New Order</button>
                    <button onClick={() => onclick("test")}>Test Api Generic</button>
                    <br/>
                    <p className="ClassAPI_ID">ID {ID} | {ID_list}</p>
                    <hr/>
                    <br/>
                    <div>
                        {print}
                    </div>
                </div>
            </main>
            <Footer/>
        </div>
    );
};