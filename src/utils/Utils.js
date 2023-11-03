/**
 * json string to json object
 * @param json string json
 * @returns {{}}
 */
export const jsonToObj = (json) => {
    return JSON.parse(JSON.stringify(json));
}


/**
 * change page
 * @param page string page
 */
export const changePage = (page) => {
    if (page.startsWith("/")) {
        page = page.substring(1);
    }

    if (window.location.pathname === page) {
        return;
    }

    document.location.href = page;
}