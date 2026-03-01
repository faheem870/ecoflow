<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import Sidebar from "@/components/Sidebar.vue";
import Topbar from "@/components/Topbar.vue";
import { useWalletStore } from "@/stores/wallet";

const route = useRoute();
const wallet = useWalletStore();
const isLanding = computed(() => route.name === "landing");
</script>

<template>
  <div class="min-h-screen" :class="wallet.darkMode ? 'dark' : ''">
    <div v-if="isLanding">
      <router-view />
    </div>
    <div v-else class="flex min-h-screen bg-gray-950">
      <Sidebar />
      <div class="flex-1 flex flex-col ml-64">
        <Topbar />
        <main class="flex-1 p-6 overflow-auto">
          <router-view />
        </main>
      </div>
    </div>
  </div>
</template>
