module.exports = {

    successResponseData(res, data, code = 200, message, extras) {
        const response = {
            data,
            meta: {
                code,
                message
            }
        };
        if (extras) {
            Object.keys(extras).forEach((key) => {
                if ({}.hasOwnProperty.call(extras, key)) {
                    response.meta[key] = extras[key];
                }
            });
        }
        return res.send(response);
    },
    successResponseWithData(res, data, message, code = 200) {
        const response = {
            data,
            meta: {
                code,
                message
            }
        };
        return res.send(response);
    },
    successResponseWithoutData(res, message, code = 200) {
        const response = {
            meta: {
                code,
                message
            }
        };
        return res.send(response);
    },

    errorResponseWithoutData(res, message, code = 0) {
        const response = {
            data: null,
            message: message
        };
        return res.status(code || 400).send(response);
    },

    errorResponseData(res, message, code = 400) {
        const response = {
            message: message
        };
        return res.status(code)
            .send(response);
    },

    validationErrorResponseData(res, message, code = 400) {
        const response = {
            message: Array.isArray(message) ? message.map(err => err.msg || err.message || err).join(', ') : message
        };
        return res.status(code)
            .send(response);
    }
};
