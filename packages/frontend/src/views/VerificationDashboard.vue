<script setup lang="ts">
import { ref, onMounted } from "vue";
import { ShieldCheck, CheckCircle, XCircle, Clock } from "lucide-vue-next";
import api from "@/utils/api";

const projects = ref<any[]>([]);
const verifications = ref<any[]>([]);

async function load() {
  const [pRes, vRes] = await Promise.all([api.get("/projects"), api.get("/verifications")]);
  projects.value = pRes.data.filter((p: any) => p.status === "pending");
  verifications.value = vRes.data;
}

async function verify(projectId: string, status: string) {
  const notes = prompt("Verification notes:");
  const score = status === "approved" ? Math.floor(Math.random() * 15) + 85 : undefined;
  await api.post("/verifications", { projectId, status, notes, score });
  await load();
}

onMounted(load);
</script>

<template>
  <div>
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-white flex items-center gap-2"><ShieldCheck class="w-7 h-7 text-emerald-400" /> Verification Dashboard</h1>
      <p class="text-gray-400 mt-1">Audit and verify carbon offset projects</p>
    </div>

    <!-- Pending -->
    <h2 class="text-lg font-semibold text-white mb-4 flex items-center gap-2"><Clock class="w-5 h-5 text-yellow-400" /> Pending Verification ({{ projects.length }})</h2>
    <div class="grid md:grid-cols-2 gap-6 mb-12">
      <div v-for="p in projects" :key="p.id" class="card">
        <h3 class="font-semibold text-white mb-1">{{ p.name }}</h3>
        <p class="text-sm text-gray-400 mb-3">{{ p.description }}</p>
        <p class="text-xs text-gray-500 mb-4">{{ p.methodology }} · {{ p.location }} · {{ p.estimatedCredits.toLocaleString() }}t</p>
        <div class="flex gap-3">
          <button @click="verify(p.id, 'approved')" class="btn-primary text-sm flex items-center gap-1"><CheckCircle class="w-4 h-4" /> Approve</button>
          <button @click="verify(p.id, 'rejected')" class="btn-secondary text-sm flex items-center gap-1 !text-red-400 !border-red-500/30"><XCircle class="w-4 h-4" /> Reject</button>
        </div>
      </div>
      <div v-if="!projects.length" class="text-gray-500 col-span-2 text-center py-8">No pending projects</div>
    </div>

    <!-- History -->
    <h2 class="text-lg font-semibold text-white mb-4">Verification History</h2>
    <div class="card overflow-hidden">
      <table class="w-full text-sm">
        <thead><tr class="text-left text-gray-500 border-b border-gray-800">
          <th class="pb-3 font-medium">Project</th><th class="pb-3 font-medium">Status</th><th class="pb-3 font-medium">Score</th><th class="pb-3 font-medium">Notes</th>
        </tr></thead>
        <tbody>
          <tr v-for="v in verifications" :key="v.id" class="border-b border-gray-800/50">
            <td class="py-3 text-white">{{ v.project?.name }}</td>
            <td class="py-3"><span class="capitalize" :class="v.status === 'approved' ? 'text-emerald-400' : 'text-red-400'">{{ v.status }}</span></td>
            <td class="py-3 text-gray-300">{{ v.score || '-' }}</td>
            <td class="py-3 text-gray-400">{{ v.notes || '-' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
