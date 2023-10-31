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

const username = getConfigAPI("key_user");
const password = getConfigAPI("key_pass");
const url = getConfigAPI("url");



export const defaultHeaders = {
    params: {
        per_page: 20,
    },
    withCredentials: true,
    auth: {
        username: getConfigAPI("key_user"),
        password: getConfigAPI("key_pass")
    },
};

export const API = axios.create({url});

export const get = (url, params = {}, headers = {}) => {
    return API.get(url, {
        params,
        headers: {
            ...defaultHeaders,
            ...headers,
        },
    });
}