const fs = require("fs");

//read the file
const code = fs.readFileSync("program.pen", "utf-8");

//split into lines
const lines = code.split("\n");

//interperet each line
for ( let line of lines ) {
    if(line.startsWith("print ")) {
        const text = line.replace("print ", "");
        console.log(text);
    }
}