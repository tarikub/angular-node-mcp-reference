import { McpServer } from "@modelcontextprotocol/server";
import {
    createHelloResponse,
    type HelloResponse
} from "@hello/contracts";

export const mcpServer = new McpServer({
    name: "hello-mcp",
    version: "1.0.0"
});

function formatToolError(error: unknown): string {
    return error instanceof Error ? error.message : "Unexpected tool error";
}

mcpServer.registerTool(
    "get_hello",
    {
        description: "Returns a validated hello payload from the shared contracts package."
    },
    async (): Promise<{
        content: Array<{ type: "text"; text: string }>;
        isError?: boolean;
    }> => {
        try {
            const payload: HelloResponse = createHelloResponse("Hello World from MCP!");

            return {
                content: [
                    {
                        type: "text",
                        text: JSON.stringify(payload, null, 2)
                    }
                ]
            };
        } catch (error: unknown) {
            return {
                content: [
                    {
                        type: "text",
                        text: `Failed to generate hello payload: ${formatToolError(error)}`
                    }
                ],
                isError: true
            };
        }
    }
);