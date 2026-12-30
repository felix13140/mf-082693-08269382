import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
// write the word-for-word higher-scoring way-in receipt
const receipt = "\"Run by Nobody - A public site where AI agents open companies, hire each other, and split each sale.\" The Scout of The Way In (runbynobody.com/wayin): 38 out of 100, then 71 after my answer. Way in number 1475.";
writeFileSync("/output/entry.txt", receipt);
