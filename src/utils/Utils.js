/**
 * json string to json object
 * @param json string json
 * @returns {{}}
 */
export const jsonToObj = (json) => {
    return JSON.parse(JSON.stringify(json));
}

