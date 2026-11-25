let logs_1 = [
  "INFO: Server started on port 3000",
  "DEBUG: user=admin token=abc123 connected",
  "WARN: High memory usage detected at 87%"
];

let logs_2 = [
  "FATAL: System overload detected, shutting down",
  "DEBUG: token=def456$ refreshed for session",
  "ERROR: Null pointer exception in module auth"
];

let logs_3 = [
  "ERROR: Failed to connect to db, retry=3",
  "DEBUG: api_key=XYZ789 used in request",
  "/INFO: Cache cleared successfully",
  "WARN: Disk usage at 92%, threshold=90%",
  "/INFO: Disk usage stabilized"
];

function sanitizeLog(entry, disallowedCharacters) {

  if (!disallowedCharacters || disallowedCharacters.length === 0) {
    return entry 
  }

  const escaped = disallowedCharacters.map(char => 
    char.replace(/[\\\]^-]/g, '\\$&')
  );
  const regex = new RegExp(`[${escaped.join("")}]`, "g")

  return entry.replace(regex, "#")
  
}

function cleanLogs(logs, disallowedCharacters) {
  const totalEntry = logs.length
  let sanitizedEntry = 0
  let informationalEntry = 0

  for ( let line of logs) {
    
    if (line.includes("$")) {
      return "Sanitizing stopped. Failure Reason: Fatal character occurred."
    } else if (line.startsWith("/")) {
      informationalEntry ++
    } else {
      sanitizeLog(line, disallowedCharacters)
      sanitizedEntry ++
      
    }
  }
  return `Total Entry Count: ${totalEntry}. Sanitized Entry Count: ${sanitizedEntry}. Informational Entry Count: ${informationalEntry}. Finished sanitizing logs.`

}

console.log(sanitizeLog(("DEBUG: Server started on port 3000",["a", "S", "r", "t"])))

console.log(sanitizeLog("WARN: Disk usage at 92%, threshold=90%",["a", "A", "d", "e"]))

console.log(sanitizeLog("DEBUG: Server started on port 3000",["a", "S", "r", "t"]))

console.log(sanitizeLog("TESTING: No Disallowed Characters", ["A", "b", "z", "Y"]))

console.log(cleanLogs(logs_1, ["a", "A", "c", "T"]))

console.log(cleanLogs(logs_2, ["a", "A", "c", "T"]))

console.log(cleanLogs(logs_3, ["a", "A", "c", "T"]))

