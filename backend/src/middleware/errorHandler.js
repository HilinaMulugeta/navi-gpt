export const errorHandler = (err, req, res, next) => {
  // let customError = {
  //     statusCode: err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR,
  //     message: err.message || "Something went wrong, please try again later.",
  // };

  // return res.status(customError.statusCode).json({status: false,  message: customError.message });

  return res.status(err.statusCode || 500).json({
    status: false,
    message: err.message || "Something went wrong, please try again later.",
  });
};
