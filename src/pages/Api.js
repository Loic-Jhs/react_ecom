import React, {useEffect, useState} from 'react';
import {getItemsProductAPI, getTokenConnexion} from "../API/API";

export const Api = () => {
    const [print, setPrint] = useState(JSON.stringify({}));
    const [ID, setID] = useState(0);

    // const token = getTokenConnexion("", "").then((res) => {
    //     try{
    //         console.log(res.data.token)
    //     }catch(e) {
    //         console.log(e)
    //     }
    // }
    // );

    const onclick = (value) => {
        getItemsProductAPI(value).then((res) => {
            setPrint(JSON.stringify({...res}));
            setID(res.data.id);
        });
    }

    return (
        <div>
            <button onClick={() => onclick(117)}>Get items 117</button>
            <button onClick={() => onclick(105)}>Get items 105</button>
            <button onClick={() => onclick(124)}>Get items 124</button>
            {ID}
            <hr/>
            <br/>

            <div>
                {print}
            </div>
        </div>
    );
};