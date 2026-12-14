// react-scripts 5 generates webpack-dev-server 4 options. Version 4 has no
// patched release, so translate those options to the version 5 format.
function toDevServer5(config) {
  const { https, onBeforeSetupMiddleware, onAfterSetupMiddleware, ...rest } = config;

  return {
    ...rest,
    server: https ? { type: "https", options: https === true ? {} : https } : "http",
    setupMiddlewares(middlewares, devServer) {
      // react-scripts calls close() on shutdown, which version 5 removed.
      devServer.close = () => devServer.stopCallback(() => {});

      onBeforeSetupMiddleware(devServer);
      onAfterSetupMiddleware({ app: { use: middleware => middlewares.push(middleware) } });
      return middlewares;
    },
  };
}

module.exports = {
  devServer: createConfig => (proxy, allowedHost) => toDevServer5(createConfig(proxy, allowedHost)),
};
