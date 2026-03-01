<script setup lang="ts">
import { Sun, Moon, LogOut, Wallet } from "lucide-vue-next";
import { useWalletStore } from "@/stores/wallet";

const wallet = useWalletStore();
const shortAddr = (addr: string) => addr.slice(0, 6) + "..." + addr.slice(-4);
</script>

<template>
  <header class="h-16 border-b border-gray-800 bg-gray-900/80 backdrop-blur-sm flex items-center justify-between px-6">
    <div>
      <h2 class="text-sm font-medium text-gray-400">Autonomous Carbon Credit Treasury</h2>
    </div>
    <div class="flex items-center gap-4">
      <button @click="wallet.toggleDark" class="p-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition">
        <Sun v-if="wallet.darkMode" class="w-5 h-5" />
        <Moon v-else class="w-5 h-5" />
      </button>
      <div v-if="wallet.isConnected" class="flex items-center gap-3">
        <span class="text-xs px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-medium capitalize">{{ wallet.role }}</span>
        <span class="text-sm text-gray-300 font-mono">{{ shortAddr(wallet.address!) }}</span>
        <button @click="wallet.disconnect" class="p-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-red-400 transition">
          <LogOut class="w-4 h-4" />
        </button>
      </div>
      <router-link v-else to="/connect" class="btn-primary text-sm flex items-center gap-2">
        <Wallet class="w-4 h-4" /> Connect
      </router-link>
    </div>
  </header>
</template>
