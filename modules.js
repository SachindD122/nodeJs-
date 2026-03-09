const fs = require('fs')
fs.writeFile("hi.py", "print", (err) => { if (err) throw err })

const os = require('os')
// console.log(os.hostname())//	Returns the hostname of the system.
// console.log(os.platform())//	Returns the operating system platform
// console.log(os.cpus())//	Returns an array of CPU/core details.
// console.log(os.arch())//Returns the CPU architecture

// Method	Description
// os.arch()	Returns the CPU architecture ('x64', 'arm', etc.).
// os.platform()	Returns the operating system platform ('win32', 'linux', 'darwin', etc.).
// os.type()	Returns the OS name ('Windows_NT', 'Linux', 'Darwin').
// os.release()	Returns the OS version.
// os.totalmem()	Returns total system memory in bytes.
// os.freemem()	Returns free system memory in bytes.
// os.cpus()	Returns an array of CPU/core details.
// os.hostname()	Returns the hostname of the system.
// os.networkInterfaces()	Returns network interface details.
// os.uptime()	Returns system uptime in seconds.

console.log(process.cwd())// Current Working Directory
console.log(process.pid)//process ID

const {log} = require('console')
log("custom log")
