<script setup lang="ts">
import { ref, onMounted } from "vue";
import { FolderPlus, MapPin, Leaf, Plus } from "lucide-vue-next";
import api from "@/utils/api";

const projects = ref<any[]>([]);
const showForm = ref(false);
const form = ref({ name: "", description: "", location: "", methodology: "", estimatedCredits: 0, imageUrl: "" });

async function load() {
  const { data } = await api.get("/projects");
  projects.value = data;
}

async function submit() {
  await api.post("/projects", form.value);
  showForm.value = false;
  form.value = { name: "", description: "", location: "", methodology: "", estimatedCredits: 0, imageUrl: "" };
  await load();
}

onMounted(load);

const statusColor = (s: string) => ({ verified: "text-emerald-400 bg-emerald-500/10", pending: "text-yellow-400 bg-yellow-500/10", rejected: "text-red-400 bg-red-500/10" }[s] || "text-gray-400");
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-2xl font-bold text-white">Carbon Offset Projects</h1>
        <p class="text-gray-400 mt-1">Submit and manage carbon offset projects</p>
      </div>
      <button @click="showForm = !showForm" class="btn-primary flex items-center gap-2">
        <Plus class="w-4 h-4" /> New Project
      </button>
    </div>

    <!-- Form -->
    <div v-if="showForm" class="card mb-8">
      <h2 class="text-lg font-semibold text-white mb-4 flex items-center gap-2"><FolderPlus class="w-5 h-5 text-emerald-400" /> Submit Project</h2>
      <div class="grid md:grid-cols-2 gap-4">
        <input v-model="form.name" class="input-field" placeholder="Project name" />
        <input v-model="form.location" class="input-field" placeholder="Location" />
        <input v-model="form.methodology" class="input-field" placeholder="Methodology (e.g. REDD+)" />
        <input v-model.number="form.estimatedCredits" class="input-field" type="number" placeholder="Estimated credits (tonnes)" />
        <textarea v-model="form.description" class="input-field md:col-span-2" rows="3" placeholder="Project description"></textarea>
        <input v-model="form.imageUrl" class="input-field md:col-span-2" placeholder="Image URL (optional)" />
      </div>
      <button @click="submit" class="btn-primary mt-4">Submit Project</button>
    </div>

    <!-- List -->
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="p in projects" :key="p.id" class="card hover:border-emerald-500/30 transition-colors">
        <img v-if="p.imageUrl" :src="p.imageUrl" class="w-full h-40 object-cover rounded-xl mb-4" />
        <div class="flex items-start justify-between mb-2">
          <h3 class="font-semibold text-white">{{ p.name }}</h3>
          <span class="text-xs px-2 py-1 rounded-full capitalize" :class="statusColor(p.status)">{{ p.status }}</span>
        </div>
        <p class="text-sm text-gray-400 mb-3 line-clamp-2">{{ p.description }}</p>
        <div class="flex items-center gap-4 text-xs text-gray-500">
          <span class="flex items-center gap-1"><MapPin class="w-3 h-3" /> {{ p.location }}</span>
          <span class="flex items-center gap-1"><Leaf class="w-3 h-3" /> {{ p.estimatedCredits.toLocaleString() }}t</span>
        </div>
      </div>
    </div>

    <div v-if="!projects.length" class="text-center text-gray-500 py-16">No projects yet. Submit one above!</div>
  </div>
</template>
