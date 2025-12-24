import { openai, supabase } from './config.js';
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { readFileSync } from "fs";


async function splitDocument(document) {
    try {
        const text = readFileSync(document, 'utf8');
        const splitter = new RecursiveCharacterTextSplitter({ 
            chunkSize: 100,
            chunkOverlap: 0 
        });
        const texts = await splitter.createDocuments([text]);
        // console.log(texts);
        return texts;
    } catch (e) {
        console.error(e.message);
        throw e;
    }
}


async function createAndStoreEmbeddings() {
    try {
        const chunkData = await splitDocument("movies.txt");
        const data = await Promise.all(
            chunkData.map( async (textChunk) => {
                const embeddingResponse = await openai.embeddings.create({
                    model: "text-embedding-ada-002",
                    input: textChunk?.pageContent
                });
                return  { 
                content: textChunk?.pageContent, 
                embedding: embeddingResponse.data[0].embedding 
                }
            })    
        );
        const { error } = await supabase.from('movies').insert(data);
        if (error) {
            throw new Error('Issue inserting data into the database.');
        }
        console.log('Embedding and storing complete!');
    }  catch (e) {
      console.error('ERROR: ' + e.message);
    }
}

createAndStoreEmbeddings();