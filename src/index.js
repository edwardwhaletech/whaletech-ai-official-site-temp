import manifestJSON from "__STATIC_CONTENT_MANIFEST";
import { getAssetFromKV, serveSinglePageApp } from "@cloudflare/kv-asset-handler";

const assetManifest = JSON.parse(manifestJSON);

export default {
  async fetch(request, env, ctx) {
    try {
      return await getAssetFromKV(
        {
          request,
          waitUntil(promise) {
            return ctx.waitUntil(promise);
          },
        },
        {
          ASSET_NAMESPACE: env.__STATIC_CONTENT,
          ASSET_MANIFEST: assetManifest,
          mapRequestToAsset: serveSinglePageApp,
        }
      );
    } catch (error) {
      const status = error?.status ?? 500;
      const message = status === 404 ? "Not Found" : "Internal Error";
      return new Response(message, { status });
    }
  },
};
