const serverUrl = `${process.env.SERVER_URL}/current-state`

const getCurrentState = async() => {

    try {

        const response = await fetch(serverUrl, {
            method: "GET",
            headers: {
                Accept: "application/json"
            }
        })
    
        if(!response.ok){
            throw new Error("Fetch call to Server to get initial state failed!")
        }

        const responseBody = await response.json();

        return responseBody;

    } catch (error) {
        console.log(error.message);
        return {
            error: error.message
        }
    }
}

export {
    getCurrentState
}