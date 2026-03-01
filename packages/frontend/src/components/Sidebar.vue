<script setup lang="ts">
import { useRoute } from "vue-router";
import {
  Leaf, Wallet, FolderPlus, ShieldCheck, Store, CreditCard, BarChart3, Home
} from "lucide-vue-next";

const route = useRoute();

const links = [
  { to: "/", icon: Home, label: "Home" },
  { to: "/connect", icon: Wallet, label: "Connect Wallet" },
  { to: "/projects", icon: FolderPlus, label: "Projects" },
  { to: "/verify", icon: ShieldCheck, label: "Verification" },
  { to: "/marketplace", icon: Store, label: "Marketplace" },
  { to: "/wallet", icon: BarChart3, label: "Green Wallet" },
  { to: "/merchant", icon: CreditCard, label: "Merchant Tool" },
];
</script>

<template>
  <aside class="fixed left-0 top-0 h-full w-64 bg-gray-900/95 backdrop-blur-sm border-r border-gray-800 flex flex-col z-40">
    <div class="p-6 flex items-center gap-3">
      <div class="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center">
        <Leaf class="w-6 h-6 text-white" />
      </div>
      <div>
        <h1 class="text-lg font-bold text-white">EcoFlow</h1>
        <p class="text-xs text-gray-500">Carbon Treasury</p>
      </div>
    </div>

    <nav class="flex-1 px-3 space-y-1">
      <router-link
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="sidebar-link"
        :class="{ active: route.path === link.to }"
      >
        <component :is="link.icon" class="w-5 h-5" />
        <span>{{ link.label }}</span>
      </router-link>
    </nav>

    <div class="p-4 border-t border-gray-800">
      <div class="card !p-3 bg-emerald-500/10 border-emerald-500/20">
        <p class="text-xs text-emerald-400 font-medium">🌍 Carbon Offset</p>
        <p class="text-lg font-bold text-emerald-300">45,200 t</p>
        <p class="text-xs text-gray-500">Total CO₂ offset</p>
      </div>
    </div>
  </aside>
</template>
