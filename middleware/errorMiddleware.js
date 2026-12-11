const errorMiddleware = (err, req, res, next) => {
  const statusCode =
    err.statusCode ||
    (err.name === "CastError" || err.name === "ValidationError"
      ? 400
      : err.code === 11000 //duplicate key error code //nested ternary
        ? 409
        : 500);
  let message = err.message || "internal server error";

  if (err.code === 11000) {
    message = "Email already Exits";
  }

  if (statusCode === 500) {
    message = "Internal Server Error";
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = errorMiddleware;
