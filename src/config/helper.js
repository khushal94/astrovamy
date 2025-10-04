const { BadRequestError } = require('../shared/errors');
const { saveUpload, saveUploadNoPrefix, saveUploadLocation }      = require('../shared/upload');

async function extractPayload(req) {
  const payload = {};

  for await (const part of req.parts()) {
    if (part.file) {
      // Save uploaded file (like icon)
      const url = await saveUploadNoPrefix(req, part);
      payload[part.fieldname] = url; // e.g. "icon"
    } else {
      payload[part.fieldname] = part.value;
    }
  }

  // Defaults
  if (payload.isActive === undefined) {
    payload.isActive = true;
  } else if (typeof payload.isActive === 'string') {
    payload.isActive = payload.isActive === 'true';
  }

  return payload;
}

async function extractPayloadLocation(req, location) {
  const payload = {};

  for await (const part of req.parts()) {
    if (part.file) {
      const url = await saveUploadLocation(req, part, location);
      payload[part.fieldname] = url;
    } else {
      payload[part.fieldname] = part.value;
    }
  }

  // Defaults
  if (payload.isActive === undefined) {
    payload.isActive = true;
  } else if (typeof payload.isActive === 'string') {
    payload.isActive = payload.isActive === 'true';
  }

  return payload;
}

async function normalizeBooleanField(obj, fieldName) {
  if (Object.prototype.hasOwnProperty.call(obj, fieldName)) {
    if (typeof obj[fieldName] === "string") {
      obj[fieldName] = obj[fieldName].toLowerCase() === "true";
    } else {
      obj[fieldName] = Boolean(obj[fieldName]);
    }
  }
}

function validateAndParseDate(input, fieldName = 'date') {
  if (!input) return null;

  const parsedDate = new Date(input);

  if (isNaN(parsedDate.getTime())) {
    throw new BadRequestError(
      `Invalid ${fieldName} format. Please provide a valid date (YYYY-MM-DD).`
    );
  }

  return parsedDate;
}


module.exports = { extractPayload, extractPayloadLocation, normalizeBooleanField, validateAndParseDate};