const mysql = require('mysql2');

const pool = mysql.createPool({
    host: "shortline.proxy.rlwy.net",
    user: "root",
    password: "GzlSFzICDJIcPYoEXXwBTOueIxfKPzmt",
    database: "railway",
    port: 31703,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    ssl: { rejectUnauthorized: false }
});

module.exports = pool.promise();