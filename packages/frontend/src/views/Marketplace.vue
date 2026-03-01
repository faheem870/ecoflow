<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { Store, Tag, Leaf, ShoppingCart } from "lucide-vue-next";
import api from "@/utils/api";

const credits = ref<any[]>([]);
const filter = ref("all");

async function load() {
  const { data } = await api.get("/credits");
  credits.value = data;
}

const filtered = computed(() => {
  if (filter.value === "all") return credits.value;
  return credits.value.filter((c: any) => c.status === filter.value);
});

async function buyCredit(id: string) {
  await api.patch(`/credits/${id}`, { status: "sold" });
  await load();
}

onMounted(load);
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-2xl font-bold text-white flex items-center gap-2"><Store class="w-7 h-7 text-emerald-400" /> Credit Marketplace</h1>
        <p class="text-gray-400 mt-1">Buy and sell verified carbon credits</p>
      </div>
      <div class="flex gap-2">
        <button v-for="f in ['all','listed','active','retired']" :key="f"
          @click="filter = f"
          class="px-4 py-2 rounded-lg text-sm capitalize transition"
          :class="filter === f ? 'bg-emerald-600 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'"
        >{{ f }}</button>
      </div>
    </div>

    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="c in filtered" :key="c.id" class="card hover:border-emerald-500/30 transition-colors">
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs px-2 py-1 rounded-full capitalize"
            :class="{
              'text-emerald-400 bg-emerald-500/10': c.status === 'active',
              'text-blue-400 bg-blue-500/10': c.status === 'listed',
              'text-gray-400 bg-gray-500/10': c.status === 'retired',
              'text-yellow-400 bg-yellow-500/10': c.status === 'sold'
            }"
          >{{ c.status }}</span>
          <span v-if="c.tokenId !== null" class="text-xs text-gray-500 font-mono">#{{ c.tokenId }}</span>
        </div>

        <h3 class="font-semibold text-white mb-1">{{ c.project?.name || 'Carbon Credit' }}</h3>

        <div class="grid grid-cols-2 gap-3 mt-4 mb-4">
          <div class="bg-gray-800/50 rounded-lg p-3">
            <p class="text-xs text-gray-500">Tonnes CO₂</p>
            <p class="text-lg font-bold text-emerald-400 flex items-center gap-1"><Leaf class="w-4 h-4" /> {{ c.tonnes }}</p>
          </div>
          <div class="bg-gray-800/50 rounded-lg p-3">
            <p class="text-xs text-gray-500">Price/tonne</p>
            <p class="text-lg font-bold text-earth-400 flex items-center gap-1"><Tag class="w-4 h-4" /> ${{ c.priceUsd }}</p>
          </div>
        </div>

        <p class="text-xs text-gray-500 mb-4">Vintage: {{ c.vintage }} · Owner: {{ c.ownerWallet?.slice(0,8) }}...</p>

        <button v-if="c.status === 'listed'" @click="buyCredit(c.id)" class="btn-primary w-full text-sm flex items-center justify-center gap-2">
          <ShoppingCart class="w-4 h-4" /> Buy Credit — ${{ (c.tonnes * c.priceUsd).toLocaleString() }}
        </button>
      </div>
    </div>

    <div v-if="!filtered.length" class="text-center text-gray-500 py-16">No credits found</div>
  </div>
</template>
