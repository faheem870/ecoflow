import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "landing", component: () => import("@/views/Landing.vue") },
    { path: "/connect", name: "connect", component: () => import("@/views/WalletConnect.vue") },
    { path: "/projects", name: "projects", component: () => import("@/views/ProjectSubmission.vue") },
    { path: "/verify", name: "verify", component: () => import("@/views/VerificationDashboard.vue") },
    { path: "/marketplace", name: "marketplace", component: () => import("@/views/Marketplace.vue") },
    { path: "/wallet", name: "wallet", component: () => import("@/views/GreenWallet.vue") },
    { path: "/merchant", name: "merchant", component: () => import("@/views/MerchantTool.vue") },
  ],
});

export default router;
