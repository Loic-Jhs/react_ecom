import axios from "axios";
import Config from "./../environments/Config.json";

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

