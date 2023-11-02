import React, {useEffect, useState} from 'react';
import {
    getItemsProductAPI_element,
    getTokenConnexion_element,
    ProductAPI_element
} from "../API/API";
import {jsonToObj} from "../Utils/Utils";

export const Api = () => {
    const [print, setPrint] = useState(JSON.stringify({}));
    const [ID, setID] = useState(0);
    const [ID_list, setID_list] = useState("[]");
    const [Data, setData] = useState({});

    // const token = getTokenConnexion_element("", "").then((res) => {
    //     try{
    //         console.log(res.data.token)
    //     }catch(e) {
    //         console.log(e)
    //     }
    // }
    // );

    const onclick = (value) => {
        if (value === "all") {
            ProductAPI_element().then((res) => {
                setPrint(JSON.stringify({responce: res}));
                setID(res[0].id)
                const tablestrindID = "[" + res.map((item) => item.id) + "]";
                setID_list(tablestrindID);
                setData(jsonToObj(res));
            });
        } else {
            getItemsProductAPI_element(value).then((res) => {
                setPrint(JSON.stringify({responce: res}));
                setID(res.id);
                setID_list("[]")
                setData(jsonToObj(res));
            });
        }
        if (value !== "all") {
            console.log(Data.id)
            console.log(Data)
        } else {
            console.log(Data[0].id)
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
        <div>
            <button onClick={() => onclick(117)}>Get items 117</button>
            <button onClick={() => onclick(105)}>Get items 105</button>
            <button onClick={() => onclick(124)}>Get items 124</button>
            <button onClick={() => onclick("all")}>Get All items</button>
            <br/>
            <p> ID {ID} | {ID_list}</p>
            <hr/>
            <br/>

            <div>
                {print}
            </div>
        </div>
    );
};