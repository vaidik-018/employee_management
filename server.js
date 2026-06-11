const http = require("http");

let employees = [
    {
        id: 1,
        name: "Vaideek",
        department: "IT",
        salary: 50000
    }
];

const server = http.createServer((req, res) => {

    console.log(req.method, req.url);

    // CORS Headers
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    // Handle Preflight Request
    if (req.method === "OPTIONS") {
        res.writeHead(200);
        return res.end();
    }

    // GET ALL EMPLOYEES
    if (req.url === "/api/employees" && req.method === "GET") {

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify(employees));
    }

    // POST EMPLOYEE
    else if (req.url === "/api/employees" && req.method === "POST") {

        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {

            try {

                const newEmployee = JSON.parse(body);

                employees.push(newEmployee);

                res.writeHead(201, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    message: "Employee Added Successfully",
                    employee: newEmployee
                }));

            } catch (error) {

                res.writeHead(400, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    message: "Invalid JSON Data"
                }));
            }
        });
    }

    // UPDATE EMPLOYEE
    else if (req.url.startsWith("/api/employees/") && req.method === "PUT") {

        const id = parseInt(req.url.split("/")[3]);

        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {

            try {

                const updatedData = JSON.parse(body);

                const employee = employees.find(emp => emp.id === id);

                if (!employee) {

                    res.writeHead(404, {
                        "Content-Type": "application/json"
                    });

                    return res.end(JSON.stringify({
                        message: "Employee Not Found"
                    }));
                }

                employee.name = updatedData.name || employee.name;
                employee.department = updatedData.department || employee.department;
                employee.salary = updatedData.salary || employee.salary;

                res.writeHead(200, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    message: "Employee Updated Successfully",
                    employee
                }));

            } catch (error) {

                res.writeHead(400, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    message: "Invalid JSON Data"
                }));
            }
        });
    }

    // DELETE EMPLOYEE
    else if (req.url.startsWith("/api/employees/") && req.method === "DELETE") {

        const id = parseInt(req.url.split("/")[3]);

        employees = employees.filter(emp => emp.id !== id);

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            message: "Employee Deleted Successfully"
        }));
    }

    // HOME ROUTE
    else if (req.url === "/" && req.method === "GET") {

        res.writeHead(200, {
            "Content-Type": "text/plain"
        });

        res.end("Employee Management API Running");
    }

    // ROUTE NOT FOUND
    else {

        res.writeHead(404, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            message: "Route Not Found"
        }));
    }

});

server.listen(5000, () => {
    console.log("Server running on port 5000");
});