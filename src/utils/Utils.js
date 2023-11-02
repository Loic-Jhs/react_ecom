/**
 * json string to json object
 * @param json string json
 * @returns {{}}
 */
export const jsonToObj = (json) => {
    return JSON.parse(JSON.stringify(json));
}

/**
 * create cookie
 * @param cname name of cookie
 * @param cvalue value of cookie
 * @param exdays expiration date
 * @returns {string}
 */
export const setCookie = (cname, cvalue, exdays) => {
    let d = new Date();
    d.setTime(d.getTime() + (exdays*24*60*60*1000));
    let expires = 'expires='+ d.toUTCString();
    document.cookie = cname + '=' + cvalue + ';' + expires + ';path=/';
    return document.cookie;
}

/**
 * get cookie
 * @param cname name of cookie
 * @returns {string}
 */
export const getCookie = (cname) => {
    let name = cname + '=';
    let decodedCookie = decodeURIComponent(document.cookie);
    let ca = decodedCookie.split(';');
    let i = 0;
    while (i < ca.length) {
        let c = ca[i];
        while (c.charAt(0) === ' ') {
            c = c.substring(1);
        }
        i++;
        if (c.indexOf(name) === 0) {
            return c.substring(name.length, c.length);
        }
    }
    return '';

}

/**
 * delete cookie
 * @param cname name of cookie
 * @returns {string}
 */
export const deleteCookie = (cname) => {
    document.cookie = cname + '=; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
    return document.cookie;
}