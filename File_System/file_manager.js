const fs = require("fs");
const readData = (file_name) => {
  return JSON.parse(fs.readFileSync("./database/" + file_name, "utf8"));
};

const writeData = (file_name, data) => {
  return fs.writeFileSync(
    "./database/" + file_name,
    JSON.stringify(data, null, 4),
  );
};
module.exports = {
  readData,
  writeData,
};
