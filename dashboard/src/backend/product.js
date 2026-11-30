import conf from "../conf/index.js"

const url = `${conf.serverURL}/api/v1/products`

const requestProduct = async ( path, options) => {
    try {
        const response = await fetch(`${url}${path}`, options)
        const result = await response.json()

        if (!response.ok) {
            throw new Error(
                result.message || `Request failed with status ${response.status}`
            )
        }

        return result;

    } catch (error) {

        throw error;
        
    }
}

const getProduct = async (id) => {
    return requestProduct( `/${encodeURIComponent(id)}`, {
        method: "GET"
    })
}

const createProduct = async (data) => {
    return requestProduct( "", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
}

const updateProduct = async (id, data) => {
    return requestProduct( `/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
}

const deleteProduct = async (id) => {
    return requestProduct( `/${encodeURIComponent(id)}`, {
        method: "DELETE",
    })
}

export {
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct
}