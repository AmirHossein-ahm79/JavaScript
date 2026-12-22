"use strict";

// JavaScript problem with Decimal Places
// console.log(0.2 + 0.1);
// console.log(0.2 + 0.1 === 0.3);

// Convert to Numbers
// console.log(Number("10"));
// console.log(+"10");

// Parsing Numbers
// console.log(Number.parseInt("40px", 10));
// console.log(Number.parseInt("x40", 10));

// console.log(Number.parseInt("  5.5rem  "));
// console.log(Number.parseFloat("  5.5rem  "));

// Check if value is NaN
// console.log(Number.isNaN(10));
// console.log(Number.isNaN("10"));
// console.log(Number.isNaN(+"x10"));
// console.log(Number.isNaN(10 / 0));
// console.log(10 / 0);

// Check if a value is number or finite
// console.log(Number.isFinite(10));
// console.log(Number.isFinite("10"));
// console.log(Number.isFinite(+"x10"));
// console.log(Number.isFinite(10 / 0));

// console.log(Number.isInteger(10));
// console.log(Number.isInteger(10.0));
// console.log(Number.isInteger("10"));
// console.log(Number.isInteger(10 / 0));

// ========================================

// Math Operation

// console.log(Math.PI);
// console.log(Math.sqrt(16));
// console.log(16 ** (1 / 2));
// console.log(8 ** (1 / 3));

// console.log(Math.min(10, 4, 30, 21, 2));
// console.log(Math.min(10, 4, 30, 21, "2"));
// console.log(Math.min(10, 4, 30, 21, "2rem"));

// console.log(Math.max(10, 4, 30, 21, 2));
// console.log(Math.max(10, 4, "30", 21, 2));
// console.log(Math.max(10, 4, "30rem", 21, 2));

// console.log(Math.random() * 10);
// console.log(Math.trunc(Math.random() * 10));

// console.log(Math.floor(1.1));
// console.log(Math.floor(1.9));

// Round integers
// console.log(Math.trunc(10.9));

// console.log(Math.round(10.1));
// console.log(Math.round(10.9));

// console.log(Math.ceil(10.1));
// console.log(Math.ceil(10.9));

// console.log(Math.floor(10.1));
// console.log(Math.floor(10.9));

// console.log(Math.trunc(10.1));

// console.log(Math.trunc(-10.1));
// console.log(Math.floor(-10.1));

// Round Decimals
// console.log((5.6).toFixed(0));
// console.log((5.6).toFixed(2));
// console.log((5.655).toFixed(2));
// console.log(+(5.655).toFixed(2));

// ========================================
// Big intergers (BigInt)

/*
  Numbers are store in 64 bits but 53 is used for digits and The rest
  is used for positions and signs
*/

// console.log(2 ** 53 - 1);
// console.log(Number.MAX_SAFE_INTEGER);
// console.log(2 ** 53 + 0);
// console.log(2 ** 53 + 1);
// console.log(2 ** 53 + 2);
// console.log(2 ** 53 + 3);

// console.log(52412626262622215251525155215523);
// console.log(52412626262622215251525155215523n);
// console.log(BigInt(52412626262622215251525155215523));
// console.log(BigInt(52412626));

// Math operations
// console.log(2000n + 2000n);
// console.log(551515151515151424242424214411411n * 1000n);

// console.log(551515151515151424242424214411411n * 1000);

// console.log(typeof 1000n);
// console.log(typeof 1000);

// console.log(Math.sqrt(16n));

// Divisions
// console.log(1 / 3);
// console.log(1n / 3n);

// console.log(10 / 3);
// console.log(10n / 3n);

// ====================================
// Dates

// const now = new Date();
// console.log(now);

// console.log(new Date("Tue Dec 22 2026 12:32:50"));
// console.log(new Date("June 20, 2020"));

// 2020-12-22T12:00:00Z
// console.log(new Date('2020-12-22T12:00:00Z'));

// console.log(new Date(2020, 1, 20, 3, 30, 0));
// console.log(new Date(2020, 10, 33));

// Pass milliseconds based on unix time stamp
// console.log(new Date(0));
// console.log(new Date(7 * 24 * 60 * 60 * 1000));

// Working with Dates
// const future = new Date(2030, 10, 22, 8, 10);
// console.log(future);
// console.log(future.getFullYear());
// console.log(future.getMonth());
// console.log(future.getDate());
// console.log(future.getDay());
// console.log(future.getHours());
// console.log(future.getMinutes());
// console.log(future.getSeconds());
// console.log(future.toISOString());
// console.log(future.getTime());

// future.setFullYear(2050);
// console.log(future);

// Get unix timestamp (milliseconds)
// console.log(new Date(1797935304006));
// console.log(Date.now());

// ========================================
