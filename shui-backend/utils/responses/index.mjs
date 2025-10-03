export function sendResponse(statusCode, data) {
    return {
        statusCode: statusCode,
        body: JSON.stringify({
            data
        })
    }
}