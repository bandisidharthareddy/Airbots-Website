const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");

const usersFile = path.join(__dirname, "..", "data", "users_store.json");
const users = JSON.parse(fs.readFileSync(usersFile, "utf-8"));

console.log(`Read ${users.length} users from ${usersFile}`);

// Hash passwords
const cherryHash = bcrypt.hashSync("cherry@m06", 10);
const airbotsHash = bcrypt.hashSync("airbots2026", 10);

console.log("Cherry test:", bcrypt.compareSync("cherry@m06", cherryHash));
console.log("Airbots test:", bcrypt.compareSync("airbots2026", airbotsHash));

for (const user of users) {
  if (user.username === "CHERRY" || user.id === "USER#01") {
    user.password_hash = cherryHash;
    console.log(`Updated CHERRY password hash`);
  } else {
    user.password_hash = airbotsHash;
    console.log(`Updated ${user.username} password hash to airbots2026`);
  }
}

fs.writeFileSync(usersFile, JSON.stringify(users, null, 2), "utf-8");
console.log("Successfully wrote updated users to users_store.json");
