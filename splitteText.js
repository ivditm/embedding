import { CharacterTextSplitter  } from "@langchain/textsplitters";
import { readFileSync } from "fs";

// LangChain text splitter
async function splitDocument() {
  const text = readFileSync('podcasts.txt', 'utf8');
  // console.log(instanceof text);
  const splitter = new CharacterTextSplitter({
    separator: " ",
    chunkSize: 150,
    chunkOverlap: 15, // in percent
  });
  const texts = await splitter.createDocuments([ text ]);
  console.log(texts);

}
splitDocument()

// https://docs.langchain.com/oss/javascript/integrations/splitters