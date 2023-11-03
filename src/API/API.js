import axios from "axios";
import Config from "./../environments/Config.json";
import {jsonToObj} from "../utils/Utils";

/**
 * get info api in Config.json
 * @param key string key in Config.json in API
 * @returns {string}
 */
const getConfigAPI = (key) => {
    return Config.API[key];
}

// Variables
// const key_user = getConfigAPI("key_user");
// const key_pass = getConfigAPI("key_pass");

/**
 * Generic Axios Call for API
 * @param target string target of API
 * @returns {Promise<axios.AxiosResponse<any>>}
 */
const getGenericApiCall = async (target) => {
    try {
        return axios.get(
            target,
        );
    } catch (e) {
        return e;
    }
}

/**
 * Generic Axios Call for API
 * @param target string target of API
 * @returns {{}}
 */
export const getGenericApiCall_element = async (target) => {
    const res = getGenericApiCall(target).then((res) => {
        try {
            return res.data;
        } catch (e) {
            return e;
        }
    });

    return (await res);
}

/**
 * Generic Axios Call for API by id
 * @param target string target of API
 * @param id int id of API
 * @returns {Promise<axios.AxiosResponse<any>>}
 */
const getGenericApiCallById = async (target, id) => {
    if (target[target.length - 1] !== "/") {
        target = target + "/";
    }

    return axios.get(
        target + id,
    );

}

/**
 * Generic Axios Call for API by id
 * @param target string target of API
 * @param id int id of API
 * @returns {{}}
 */
export const getGenericApiCallById_element = async (target, id) => {
    const res = getGenericApiCallById(target, id).then((res) => {
        try {
            return res.data;
        } catch (e) {
            return e;
        }
    });

    return (await res);
}

/**
 * Get all products
 * @returns {Promise<axios.AxiosResponse<any>>}
 */
const ProductAPI = async () => {
    return axios.get(
        "https://eisee-it.o3creative.fr/2023/groupe2/wp-json/wp/v2/product"
    )
}

/**
 * Get all products
 * @returns {[]}
 */
export const ProductAPI_element = async () => {
    const res = ProductAPI().then((res) => {
        try {
            return res.data;
        } catch (e) {
            return e;
        }
    });

    return (await res);
}

/**
 * Get a product by id
 * @param id int id of product
 * @returns {Promise<axios.AxiosResponse<any>>}
 */
const getItemsProductAPI = async (id) => {
    return axios.get(
        "https://eisee-it.o3creative.fr/2023/groupe2/wp-json/wp/v2/product/" + id,
    );
}

/**
 * Get a product by id
 * @param id int id of product
 * @returns {{}}
 */
export const getItemsProductAPI_element = async (id) => {
    const res = getItemsProductAPI(id).then((res) => {
        try {
            return res.data;
        } catch (e) {
            return e;
        }
    });

    return (await res);
}

/**
 * get token of connexion
 * @param user string username
 * @param pwd string password
 * @returns {Promise<*|axios.AxiosResponse<any>>}
 */
const getTokenConnexion = async (user, pwd) => {
    try {
        return axios.post(
            "https://eisee-it.o3creative.fr/2023/groupe2/wp-json/jwt-auth/v1/token/",
            {
                "username": user,
                "password": pwd
            }
        )
    } catch (e) {
        return e
    }
}

/**
 * get token of connexion
 * @param user string username
 * @param pwd string password
 * @returns token string
 */
export const getTokenConnexion_element = async (user, pwd) => {
    const res = getTokenConnexion(user, pwd).then((res) => {
        try {
            return res.data.token;
        } catch (e) {
            return e;
        }
    });

    return (await res);
}

/**
 * get woocommerce orders
 * @returns token string
 */
export const getWooCommerce = async () => {

    return axios.get(
        "https://eisee-it.o3creative.fr/2023/groupe2/wp-json/wc/v3/orders",
        {
            auth: {
                "username": "ck_e30e489bfe9990edb792ce1ad7436620dff7cb29",
                "password": "cs_82c3e0ccfb784baa8052e1edfbc438aa3f3724fc"
            }

        }
    );
}

    /**
 * get woocommerce orders by id
 * @param id integer
 * @returns order string
 */
export const getWooCommerceById = async (id) => {

        return axios.get(
            "https://eisee-it.o3creative.fr/2023/groupe2/wp-json/wc/v3/orders/" + id,
            {
                auth: {
                    "username": "ck_e30e489bfe9990edb792ce1ad7436620dff7cb29",
                    "password": "cs_82c3e0ccfb784baa8052e1edfbc438aa3f3724fc"
                }

            }
        );
    }

        /**
 * set WooCommerce Order
 * @param id integer
 * @returns order string
 */
export const setWooCommerce = async () => {

        return axios.post(
            "https://eisee-it.o3creative.fr/2023/groupe2/wp-json/wc/v3/orders/",
            {
                auth: {
                    "username": "ck_e30e489bfe9990edb792ce1ad7436620dff7cb29",
                    "password": "cs_82c3e0ccfb784baa8052e1edfbc438aa3f3724fc"
                }
            }

        );
    }

/**
 * Valide Payment of order
 * @param cardNumber string card number
 * @param cardExpirationDate string card expiration date
 * @param cardCvx string card cvx
 * @returns {Promise<axios.AxiosResponse<any>>}
 */
const validePayment = async (cardNumber, cardExpirationDate, cardCvx) => {
    return axios.get(
        "http://localhost:3001/PaymentValidation?cardNumber=" + cardNumber + "&cardExpirationDate=" + cardExpirationDate + "&cardCvx=" + cardCvx
    );
}

/**
 * Valide Payment of order
 * @param cardNumber string card number
 * @param cardExpirationDate string card expiration date
 * @param cardCvx string card cvx
 * @returns {{}}
 */
export const validePayment_element = async (cardNumber, cardExpirationDate, cardCvx) => {
    const res = validePayment(cardNumber, cardExpirationDate, cardCvx).then((res) => {
        try {
            return res.data;
        } catch (e) {
            return e;
        }
    });

    return (await res);
}
