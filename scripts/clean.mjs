import { rm } from 'node:fs/promises';

// Remove only the generated output, so deleted or newly drafted pages cannot
// survive a production rebuild. Resolve relative to this script, not the cwd.
await rm(new URL('../_site/', import.meta.url), { recursive: true, force: true });
