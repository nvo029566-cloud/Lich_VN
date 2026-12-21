import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "vn.lichviet.giale",
  appName: "Lịch Việt & Gia Lễ",
  webDir: "out",
  backgroundColor: "#6D1212",
  server: {
    androidScheme: "https",
  },
  ios: {
    backgroundColor: "#6D1212",
    contentInset: "never",
  },
  android: {
    backgroundColor: "#6D1212",
    allowMixedContent: true,
  },
};

export default config;
