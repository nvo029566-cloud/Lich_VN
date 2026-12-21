import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "vn.lichviet.giale",
  appName: "Lịch Việt & Gia Lễ",
  webDir: "out",
  server: {
    androidScheme: "https",
  },
  android: {
    backgroundColor: "#7F1D1D",
    allowMixedContent: true,
  },
};

export default config;
