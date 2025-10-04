import { randomUUID } from "node:crypto";
import z from "zod";

import { UserCreateSchema, UserResponseSchema } from "../schemas/index.js";
import { fastifyTypedInstance } from "../types/index.js";

interface User {
    id: string;
    name: string;
    email: string;
    password: string;
}

const users: User[] = [];

const tags = ["Users"];

export default async function routes(app: fastifyTypedInstance) {
    app.get(
        "/users",
        {
            schema: {
                tags: tags,
                description: "Get all users",
                summary: "List users",
                response: {
                    200: z.array(UserResponseSchema),
                },
            },
        },
        async () => {
            return users;
        }
    );

    app.post(
        "/users",
        {
            schema: {
                body: UserCreateSchema,
                description: "Create a new user",
                tags: tags,
                summary: "Create user",
                response: {
                    201: UserResponseSchema,
                },
            },
        },
        async (request, reply) => {
            const { name, email, password } = request.body;
            const user: User = { id: randomUUID(), name, email, password };
            users.push(user);
            return reply.status(201).send(user);
        }
    );
}
