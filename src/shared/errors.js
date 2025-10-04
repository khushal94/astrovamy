class AppError extends Error {
  constructor(statusCode = 500, message = 'Internal Server Error') {
    super(message);
    this.statusCode = statusCode;
  }
}
class NotFoundError extends AppError {
  constructor(entity = 'Resource') {
    super(404, `${entity} not found`);
  }
}

class BadRequestError extends AppError {
  constructor(message = 'Bad Request') {
    super(400, message);
  }
}

module.exports = { AppError, NotFoundError, BadRequestError };
