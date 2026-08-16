import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
    schema: "./schema.graphql",
    config: { useTypeImports: true },
    documents: [
        "src/graphql/operations/attachment.graphql",
        "src/graphql/operations/auth.graphql",
        "src/graphql/operations/fragments.graphql",
        "src/graphql/operations/paste.graphql",
        "src/graphql/operations/tag.graphql",
        "src/graphql/operations/user.graphql"
    ],
    generates: {
        "src/graphql/schema-types.ts": {
            plugins: ["typescript"]
        },
        "src/graphql/generated.ts": {
            plugins: [
                {
                    "typescript-operations": {
                        importOperationTypesFrom: "schema-types",
                        preResolveTypes: false
                    }
                },
                "typed-document-node"
            ]
        }
    }
};

export default config;
