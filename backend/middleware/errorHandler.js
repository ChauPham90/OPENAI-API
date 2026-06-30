export function asyncHandler(fn) {
   return (req, res, next) => {
      Promise.resolve(fn(req, res, next)).catch(next);
   };
}

export function errorHandler(err, req, res, _next) {
   console.error("Error:", err.response?.data ?? err);
   res.status(500).json({
      error: "An error occurred while processing the request.",
   });
}
