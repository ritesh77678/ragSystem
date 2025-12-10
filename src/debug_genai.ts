import { GoogleGenAI } from "@google/genai";

const genAI = new GoogleGenAI({ apiKey: process.env.API_KEY || "test" });

const models = genAI.models;
console.log("Methods on genAI.models:");
const proto = Object.getPrototypeOf(models);
console.log(Object.getOwnPropertyNames(proto).sort().join('\n'));

