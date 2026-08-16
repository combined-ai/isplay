import { serve } from "@hono/node-server";
import { IsplayStore } from "@isplay/postgres";
import { createApp } from "./app.js";

export type StartServerOptions = {
  port?: number;
  host?: string;
  apiKey?: string;
  connectionString?: string;
  artifactsDir?: string;
};

export async function startServer(options: StartServerOptions = {}): Promise<{ url: string; store: IsplayStore; stop: () => Promise<void> }> {
  const port = options.port ?? Number(process.env.PORT ?? 7373);
  const host = options.host ?? process.env.ISPLAY_HOST ?? "127.0.0.1";
  const apiKey = options.apiKey ?? process.env.ISPLAY_API_KEY;
  assertSafeExposure(host, apiKey);
  const connectionString = options.connectionString ?? process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is required to start isplay server.");
  }
  const store = new IsplayStore({
    connectionString,
    artifactsDir: options.artifactsDir ?? process.env.ISPLAY_ARTIFACTS_DIR ?? ".isplay/artifacts"
  });
  await store.migrate();
  const server = serve({
    fetch: createApp(store, { apiKey }).fetch,
    port,
    hostname: host
  });
  return {
    url: `http://${displayHost(host)}:${port}`,
    store,
    stop: async () => {
      server.close();
      await store.close();
    }
  };
}

export function assertSafeExposure(host: string, apiKey?: string): void {
  if (!isLoopback(host) && !apiKey) throw new Error("ISPLAY_API_KEY is required when ISPLAY_HOST is not loopback.");
}

function isLoopback(host: string): boolean {
  return host === "localhost" || host === "::1" || host === "[::1]" || /^127(?:\.\d{1,3}){3}$/.test(host);
}

function displayHost(host: string): string {
  return host.includes(":") && !host.startsWith("[") ? `[${host}]` : host;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  startServer()
    .then(({ url }) => {
      console.log(`isplay API listening at ${url}`);
    })
    .catch((error) => {
      console.error(error instanceof Error ? error.message : String(error));
      process.exitCode = 1;
    });
}

export { createApp };
