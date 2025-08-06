import { readFile } from 'fs/promises';
import { join } from 'pathe';
import { defineEventHandler } from 'h3';

export default defineEventHandler(async (event) => {
  console.log('HANDLER HIT')

  const root_1 = event.context?.runtimeConfig?.public
    ?.__MYPUBLICVAL__ as string;
  const root_2 = event.context?.runtimeConfig?.__MYPRIVATEVAL__ as string;

  const path = event.node.req.url?.replace(/^\/__mocks\//, '') ?? '';
  const fullPath = join(root_1, path);
  console.log('[myhandler] root_1:', root_1);
  console.log('[myhandler] root_2:', root_2);
  console.log('[myhandler] fullPath:', fullPath);

  try {
    const contents = await readFile(fullPath, 'utf-8');
    return JSON.parse(contents);
  } catch (e: any) {
    return {
      error: `Mock file not found: ${fullPath}`,
      message: e.message,
    };
  }
});
