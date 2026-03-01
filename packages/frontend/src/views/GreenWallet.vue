<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { BarChart3, Leaf, DollarSign, Recycle, TrendingUp } from "lucide-vue-next";
import api from "@/utils/api";
import { useWalletStore } from "@/stores/wallet";

const wallet = useWalletStore();
const credits = ref<any[]>([]);
const analytics = ref<any>(null);

async function load() {
  const [cRes, aRes] = await Promise.all([
    api.get("/credits", { params: { owner: wallet.address } }),
    api.get("/analytics"),
  ]);
  credits.value = cRes.data;
  analytics.value = aRes.data;
}

const totalTonnes = computed(() => credits.value.reduce((sum: number, c: any) => sum + c.tonnes, 0));
const totalValue = computed(() => credits.value.reduce((sum: number, c: any) => sum + c.tonnes * c.priceUsd, 0));
const activeCredits = computed(() => credits.value.filter((c: any) => c.status === "active"));
const retiredCredits = computed(() => credits.value.filter((c: any) => c.status === "retired"));

async function retireCredit(id: string) {
  await api.patch(`/credits/${id}`, { status: "retired" });
  await load();
}

onMounted(load);
</script>

<template>
  <div>
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-white flex items-center gap-2"><BarChart3 class="w-7 h-7 text-emerald-400" /> Green Wallet</h1>
      <p class="text-gray-400 mt-1">Your carbon credit portfolio & environmental impact</p>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div class="card flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center"><Leaf class="w-6 h-6 text-emerald-400" /></div>
        <div><p class="text-2xl font-bold text-white">{{ totalTonnes.toLocaleString() }}</p><p class="text-xs text-gray-500">Total Tonnes</p></div>
      </div>
      <div class="card flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-earth-500/10 flex items-center justify-center"><DollarSign class="w-6 h-6 text-earth-400" /></div>
        <div><p class="text-2xl font-bold text-white">${{ totalValue.toLocaleString() }}</p><p class="text-xs text-gray-500">Portfolio Value</p></div>
      </div>
      <div class="card flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center"><TrendingUp class="w-6 h-6 text-blue-400" /></div>
        <div><p class="text-2xl font-bold text-white">{{ activeCredits.length }}</p><p class="text-xs text-gray-500">Active Credits</p></div>
      </div>
      <div class="card flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center"><Recycle class="w-6 h-6 text-purple-400" /></div>
        <div><p class="text-2xl font-bold text-white">{{ retiredCredits.length }}</p><p class="text-xs text-gray-500">Retired Credits</p></div>
      </div>
    </div>

    <!-- Credits -->
    <h2 class="text-lg font-semibold text-white mb-4">Your Credits</h2>
    <div class="space-y-3">
      <div v-for="c in credits" :key="c.id" class="card !p-4 flex items-center justify-between">
        <div class="flex items-center gap-4">
          <div class="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
            <Leaf class="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <p class="font-medium text-white">{{ c.project?.name || 'Carbon Credit' }}</p>
            <p class="text-xs text-gray-500">{{ c.tonnes }}t · ${{ c.priceUsd }}/t · Vintage {{ c.vintage }}</p>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-xs px-2 py-1 rounded-full capitalize"
            :class="c.status === 'active' ? 'text-emerald-400 bg-emerald-500/10' : c.status === 'retired' ? 'text-gray-400 bg-gray-500/10' : 'text-blue-400 bg-blue-500/10'"
          >{{ c.status }}</span>
          <button v-if="c.status === 'active'" @click="retireCredit(c.id)" class="text-xs px-3 py-1.5 rounded-lg bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 transition">
            <Recycle class="w-3 h-3 inline mr-1" /> Retire
          </button>
        </div>
      </div>
      <div v-if="!credits.length" class="text-center text-gray-500 py-12">No credits in your wallet. Visit the marketplace to buy some!</div>
    </div>

    <!-- Global Analytics -->
    <div v-if="analytics" class="mt-12">
      <h2 class="text-lg font-semibold text-white mb-4">Global Impact</h2>
      <div class="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <div class="card text-center"><p class="text-2xl font-bold text-emerald-400">{{ analytics.totalProjects }}</p><p class="text-xs text-gray-500">Total Projects</p></div>
        <div class="card text-center"><p class="text-2xl font-bold text-emerald-400">{{ analytics.totalTonnesOffset?.toLocaleString() }}t</p><p class="text-xs text-gray-500">CO₂ Offset</p></div>
        <div class="card text-center"><p class="text-2xl font-bold text-earth-400">${{ analytics.totalCarbonTax?.toLocaleString() }}</p><p class="text-xs text-gray-500">Carbon Tax Collected</p></div>
      </div>
    </div>
  </div>
</template>
