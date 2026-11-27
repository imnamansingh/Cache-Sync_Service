import conf from "../conf/index.js"

const url = `${conf.serverURL}/api/v1/products`

const requestProduct = async (action, path, options) => {
    try {
        const response = await fetch(`${url}${path}`, options)
        const result = await response.json()

        if (!response.ok) {
            throw new Error(
                result.statusText || `Request failed with status ${response.status}`
            )
        }

        return result;

    } catch (error) {

        return {
            error: `Failed to ${action}: ${error.message}`
        };
        
    }
}

const getProduct = async (id) => {
    return requestProduct("get product", `/${encodeURIComponent(id)}`, {
        method: "GET"
    })
}

const createProduct = async (data) => {
    return requestProduct("create product", "", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
}

const updateProduct = async (id, data) => {
    return requestProduct("update product", `/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
}

export {
    getProduct,
    createProduct,
    updateProduct
}