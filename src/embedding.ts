import { GoogleGenAI } from "@google/genai";
import text from './text.js'
import { GoogleGenerativeAI } from '@google/generative-ai'   

const genAI = new GoogleGenAI({ apiKey: process.env.API_KEY! || "AIzaSyAx-WDOCAXu3D24A0qd_8TVYSYehkXSxKE" });
const ai = new GoogleGenerativeAI("AIzaSyAx-WDOCAXu3D24A0qd_8TVYSYehkXSxKE")

const paras = text.trim().split(/\n\s*\n/)

paras.forEach((p, i) => console.log(i, p))

export async function main() {

    const response = await genAI.models.generateContent({
        model: "gemini-2.5-flash",
        contents: "Explain how AI works in a few words",
    });
    console.log(response.text);
}

export async function embedText(text: string) {

    const result = await genAI.models.embedContent({
        model: "text-embedding-004",
        contents: text,
    });

    return result.embeddings?.values()
}

export async function embedWithChunk(chunks: {content: string}[]){

    const model = ai.getGenerativeModel({model: "text-embedding-004"})
    const result = await model.batchEmbedContents({
        requests: chunks.map(chunk => ({
            content: {
                role: "USER",
                parts: [
                    {
                        text: chunk.content
                    }
                ]
            }
        }))
    })

    return result.embeddings.values()
}

const chunks = paras.map((p) => ({content: p}))

embedWithChunk(chunks)
    .then(res => {
        if (!res) return
        for(let ele of res){
            console.log(ele)
        }
    })
    .catch(console.error)

// export async function embedWithChunk(chunks: { content: string }[]) {

//     const vectors = await genAI.models.embedContent({
//         model: "text-embedding-004",
//         contents: chunks
//     })

//     return vectors
// }

// embedText("hello world")
// .then(res => {
//     if (!res) return
//     for(let ele of res){
//         console.log(ele)
//     }
// })
// .catch(console.error)


