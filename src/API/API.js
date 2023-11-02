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
 * @constructor
 */
export const ProductAPI = async () => {
    return axios.get(
        "https://eisee-it.o3creative.fr/2023/groupe2/wp-json/wp/v2/product"
    )
}

/**
 * Get a product by id
 * @param id int id of product
 * @returns {Promise<axios.AxiosResponse<any>>}
 */
export const getItemsProductAPI = async (id) => {
    return axios.get(
        "https://eisee-it.o3creative.fr/2023/groupe2/wp-json/wp/v2/product/" + id,
    );
}

/**
 * get token of connexion
 * @param user string username
 * @param pwd string password
 * @returns {Promise<*|axios.AxiosResponse<any>>}
 */
export const getTokenConnexion = async (user, pwd) => {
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

