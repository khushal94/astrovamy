const success = (data, message = 'OK') => ({ success: true, message, data });
const fail    = (message = 'Error', details) => ({ success: false, message, details });

module.exports = { success, fail };
