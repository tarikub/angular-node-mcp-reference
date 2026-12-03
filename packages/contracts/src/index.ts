import { Type } from "@sinclair/typebox";
import type { Static } from "@sinclair/typebox";
import { TypeCompiler } from "@sinclair/typebox/compiler";

export const HelloResponseSchema = Type.Object({
    message: Type.String(),
    timestamp: Type.String(),
    success: Type.Boolean()
});

export type HelloResponse = Static<typeof HelloResponseSchema>;

const helloValidator = TypeCompiler.Compile(HelloResponseSchema);

export function createHelloResponse(message = "Hello World!"): HelloResponse {
    const payload: HelloResponse = {
        message,
        timestamp: new Date().toISOString(),
        success: true
    };

    if (!helloValidator.Check(payload)) {
        throw new Error("Generated payload failed HelloResponseSchema validation.");
    }

    return payload;
}