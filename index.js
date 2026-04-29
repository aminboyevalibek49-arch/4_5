const http = require("http");
const { readData, writeData } = require("./File_System/file_manager");
const { v4 } = require("uuid");

const option = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
};

const app = http.createServer((req, res) => {
  // GET
  if (req.method === "GET" && req.url === "/get_all_students") {
    const students = readData("students.json");

    res.writeHead(200, option);
    return res.end(JSON.stringify(students));
  }

  // POST
  if (req.method === "POST" && req.url === "/add_student") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      const { name, surname, profession } = JSON.parse(body);

      const filedata = readData("students.json");

      filedata.push({
        id: v4(),
        name,
        surname,
        profession,
      });

      writeData("students.json", filedata);

      res.writeHead(201, option);
      res.end(
        JSON.stringify({
          message: "added new student",
        }),
      );
    });
  }

  // PUT
  if (req.method === "PUT" && req.url.startsWith("/update_student/")) {
    const reqId = req.url.split("/")[2];

    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      const { name, surname, profession } = JSON.parse(body);

      const fileData = readData("students.json");

      const foundedStudent = fileData.find((s) => s.id === reqId);

      if (!foundedStudent) {
        res.writeHead(404, option);
        return res.end(JSON.stringify({ message: "Student not found" }));
      }

      fileData.forEach((item) => {
        if (item.id === reqId) {
          item.name = name || item.name;
          item.surname = surname || item.surname;
          item.profession = profession || item.profession;
        }
      });

      writeData("students.json", fileData);

      res.writeHead(200, option);
      res.end(JSON.stringify({ message: "Updated student" }));
    });
  }

  // DELETE
  if (req.method === "DELETE" && req.url.startsWith("/delete_student/")) {
    const reqId = req.url.split("/")[2];

    const students = readData("students.json");

    const newData = students.filter((item) => item.id !== reqId);

    if (students.length === newData.length) {
      res.writeHead(404, option);
      return res.end(JSON.stringify({ message: "Student not found" }));
    }

    writeData("students.json", newData);

    res.writeHead(200, option);
    res.end(JSON.stringify({ message: "Deleted student" }));
  }
});

app.listen(3000, () => {
  console.log("ishladi");
});
