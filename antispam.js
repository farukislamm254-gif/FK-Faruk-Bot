const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter a message: ", msg => {
  const words = msg.trim().split(/\s+/);
  const repeated = words.length >= 5 &&
    new Set(words).size <= 2;

  if (repeated) {
    console.log("🚫 SPAM DETECTED!");
    console.log("⚠️ FK FARUK BOT: Spam not allowed.");
  } else {
    console.log("✅ No obvious spam found.");
  }

  rl.close();
});
