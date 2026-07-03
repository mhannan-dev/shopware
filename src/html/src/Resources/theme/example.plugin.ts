// Example TypeScript for Shopware storefront customizations
// Build: npm run build
// Watch: npm run watch

interface ShopwarePlugin {
  init(): void;
}

class ExamplePlugin implements ShopwarePlugin {
  init(): void {
    console.log("TypeScript plugin loaded");
  }
}

// Register with Shopware's PluginManager
(window as any).PluginManager?.register(
  "ExamplePlugin",
  ExamplePlugin,
  "[data-example-plugin]"
);
