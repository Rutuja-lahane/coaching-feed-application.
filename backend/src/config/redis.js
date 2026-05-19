const { createClient } = require("redis");

const redisClient = createClient({
  username: "default",
  password: "HKRev8q430CSmWkNyo6ud9qbds0vphW7",
  socket: {
    host: "softshell-respect-name-58637.db.redis.io",
    port: 13611,
  },
});

redisClient.on("error", (err) =>
  console.log("Redis Error:", err)
);

(async () => {
  await redisClient.connect();
  console.log("Redis Connected");
})();

module.exports = redisClient;