import {
  defineNuxtModule,
  addServerHandler,
  addTemplate,
  resolvePath,
  createResolver,
  addDevServerHandler,
  useRuntimeConfig,
} from '@nuxt/kit';

const dynamic_path_loaded_from_some_config = 'MySpecialPlace';
export default defineNuxtModule({
  meta: {
    name: 'mypackage',
    configKey: 'mypackage',
  },

  async setup(_, nuxt) {
    if (!nuxt.options.dev) return;

    console.log('[mypackage] import.meta.url:', import.meta.url);

    const rootPath = await resolvePath(dynamic_path_loaded_from_some_config);
    const config = useRuntimeConfig();
    config.public.__MYPUBLICVAL__ = rootPath;
    config.__MYPRIVATEVAL__ = rootPath;

    console.log('[mypackage] rootPath:', rootPath);
    console.log('[mypackage] __MYPUBLICVAL__:', config.public.__MYPUBLICVAL__);
    console.log('[mypackage] __MYPRIVATEVAL__:', config.__MYPRIVATEVAL__);

    const resolver = createResolver(import.meta.url);
    const _handlerPath = resolver.resolve('./runtime/server/mock-handler');
    console.log('[mypackage] _handlerPath:', '.' + _handlerPath);

    addServerHandler({
      route: '/__mocks__/**',
      // handler: '@mypackage/core/runtime/server/mock-handler',
      handler: _handlerPath,
    });
  },
});
