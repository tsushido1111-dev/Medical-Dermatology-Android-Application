import type React from "react";

declare module "expo-router/entry" {
  const entry: React.ComponentType<any>;
  export default entry;
}
