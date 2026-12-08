
const requestLogger = (req, res, next) => {
  console.log("REQUEST RECEIVED:", req.method, req.originalUrl);

  const startTime = Date.now();

  res.on("finish", () => {
    const responseTime = Date.now() - startTime;

    console.log(
      `[${req.method}] [${req.originalUrl}] [${res.statusCode}] [${responseTime} ms]`
    );
  });

  next();
};

module.exports = requestLogger;
