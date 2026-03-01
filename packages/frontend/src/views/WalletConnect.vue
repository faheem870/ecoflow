<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { Wallet, User, ShieldCheck, ShoppingBag, Store } from "lucide-vue-next";
import { useWalletStore } from "@/stores/wallet";

const wallet = useWalletStore();
const router = useRouter();
const selectedRole = ref("buyer");
const loading = ref(false);
const error = ref("");

const roles = [
  { value: "owner", label: "Project Owner", icon: User, desc: "Submit carbon offset projects" },
  { value: "verifier", label: "Verifier", icon: ShieldCheck, desc: "Audit and verify projects" },
  { value: "buyer", label: "Buyer", icon: ShoppingBag, desc: "Purchase carbon credits" },
  { value: "merchant", label: "Merchant", icon: Store, desc: "Accept green payments" },
];

async function connectWallet() {
  loading.value = true;
  error.value = "";
  try {
    await wallet.connect(selectedRole.value);
    router.push("/marketplace");
  } catch (e: any) {
    error.value = e.message || "Failed to connect";
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="max-w-lg mx-auto mt-12">
    <div class="text-center mb-8">
      <div class="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
        <Wallet class="w-8 h-8 text-emerald-400" />
      </div>
      <h1 class="text-2xl font-bold text-white">Connect Your Wallet</h1>
      <p class="text-gray-400 mt-2">Choose your role and connect with MetaMask</p>
    </div>

    <div class="card space-y-6">
      <div>
        <label class="text-sm font-medium text-gray-300 mb-3 block">Select Your Role</label>
        <div class="grid grid-cols-2 gap-3">
          <button
            v-for="r in roles"
            :key="r.value"
            @click="selectedRole = r.value"
            class="p-4 rounded-xl border transition-all text-left"
            :class="selectedRole === r.value
              ? 'border-emerald-500 bg-emerald-500/10 text-white'
              : 'border-gray-700 bg-gray-800/50 text-gray-400 hover:border-gray-600'"
          >
            <component :is="r.icon" class="w-5 h-5 mb-2" :class="selectedRole === r.value ? 'text-emerald-400' : ''" />
            <p class="text-sm font-medium">{{ r.label }}</p>
            <p class="text-xs text-gray-500 mt-1">{{ r.desc }}</p>
          </button>
        </div>
      </div>

      <div v-if="error" class="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl p-3">{{ error }}</div>

      <button @click="connectWallet" :disabled="loading" class="btn-primary w-full flex items-center justify-center gap-2">
        <Wallet class="w-5 h-5" />
        {{ loading ? "Connecting..." : "Connect MetaMask" }}
      </button>

      <p class="text-xs text-gray-500 text-center">Make sure MetaMask is installed and connected to BSC Testnet</p>
    </div>
  </div>
</template>
