ARG NODE_REGISTRY=mirror.gcr.io
FROM ${NODE_REGISTRY}/library/node:24-alpine@sha256:427a23a8622a9e535f4b665861ed9a07ee18b11955de2ba73e461681beaafb44
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=8080
COPY server.mjs ./
COPY docs/ ./docs/
USER node
EXPOSE 8080
HEALTHCHECK --interval=10s --timeout=3s --start-period=4s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:8080/healthz').then(r=>r.json()).then(j=>process.exit(j.status==='ok'?0:1)).catch(()=>process.exit(1))"]
CMD ["node", "server.mjs"]
