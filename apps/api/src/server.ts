import express from "express";
import { createHelloResponse } from "@hello/contracts";

const app = express();
const port = 3000;

app.use(express.json());

app.get("/api/hello", (_req, res) => {
   try {
        const response = createHelloResponse("Hello World from Node.js!");
        return res.json(response);
    } catch (error: unknown) {
        const detail = error instanceof Error ? error.message : "Unexpected error";
        console.error(`Failed to generate hello response: ${detail}`);
        return res.status(500).json({ error: "Invalid response" });
    }
});

app.listen(port, () => {
    console.log(`API running at http://localhost:${port}`);
});
                                                                                        2