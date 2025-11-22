
const ratelimit = async (req, res, next) => {
  try {
    const ip = req.ip;
    const { success } = await import("../config/upstash.js").then((module) =>
      module.default.ratelimit.limit(ip)
    ); 
    if (!success) {
      return res
        .status(429)
        .json({ message: "Too many requests. Please try again later." });
    } 
    next();
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

export default ratelimit;