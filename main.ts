/**
 * @author Miles Aube
 * @version 1.0.0
 * @date 2025-12-03
 * @fileoverview This program shows simple if/else statements in TypeScript.
 */

// Example 1: Single-line true/false branches
let hungry: string = "yes";

if (hungry === "yes") {
  console.log("Go eat something");
} else {
  console.log("Go for a walk");
}

// Example 2: Multi-line true/false branches
let chanceOfRain: number = 60;

if (chanceOfRain >= 50) {
  // true branch
  console.log("Bring an umbrella.");
  console.log("Also bring rain boots!");
  console.log("Stay dry!");
} else {
  // false branch
  console.log("Bring a sun hat.");
  console.log("Also bring a swimsuit!");
  console.log("Enjoy the sunshine!");
}