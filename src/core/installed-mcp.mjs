// Client-owned on-demand stdio entry. The shipped Plugin intentionally supplies
// no grant provider; its only write route is the optional native checkpoint.
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { createInstalledMcpServer } from './mcp-server.mjs';

serveStdio(createInstalledMcpServer);
