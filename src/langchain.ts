import { RecursiveCharacterTextSplitter, MarkdownTextSplitter } from "@langchain/textsplitters";
import text from "./text.js";

const markdownDocument = `
    # Chapter 1: Introduction
    This is the main topic of the document.

    ## Section 1.1: Background
    This section covers the context and history.
    Content for background...

    ### Subsection 1.1.1: Key Dates
    Here are the important dates.
    Content for key dates...

    # Chapter 2: Conclusion
    The final thoughts on the topic.
`;

const splitter = new MarkdownTextSplitter({});

const docs = await splitter.createDocuments([markdownDocument]);

// console.log(docs[0].metadata)

// The first chunk will automatically have the nearest header attached as metadata:
// console.log(docs[0].metadata); 
// Output: { loc: { lines: { from: 1, to: 2 } }, "header": "Chapter 1: Geography" }


// const splitter = new RecursiveCharacterTextSplitter({
//     chunkSize: 1000,
//     chunkOverlap: 200,
//     separators: separators, // Use your custom hierarchical separators
// });

// Since the splitter is now context-aware (by header), we still manually 
// add the rich metadata to EVERY resulting chunk, as discussed earlier.
// const documentMetadata = {
//     doc_id: "Manual_Header_Split",
//     source: "Markdown File",
    // We can't automatically extract the header *value* this way, 
    // but we can ensure chunks are linked to the source.
// };

// const docs = await splitter.createDocuments(
//     [markdownText],
//     [documentMetadata]
// );


// console.log(`Generated ${docs.length} chunks.`);


// for (const doc of docs) {
//     console.log(doc.metadata);
// }
// If a chunk is larger than 1000 characters, the splitter will break it using the
// lowest-priority separators (e.g., newline or space) but ONLY within the 
// boundary of the next highest-priority separator (e.g., the current section).