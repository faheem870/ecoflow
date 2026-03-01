<script setup lang="ts">
import { Leaf, Shield, Store, BarChart3, ArrowRight, Globe, Zap, TreePine } from "lucide-vue-next";

const features = [
  { icon: Leaf, title: "Verified Carbon Credits", desc: "ERC-721 NFTs representing verified carbon offsets with full audit trail." },
  { icon: Shield, title: "Decentralized Verification", desc: "Community-driven verification ensures transparency and trust." },
  { icon: Store, title: "Credit Marketplace", desc: "Trade carbon credits on our decentralized exchange with minimal fees." },
  { icon: BarChart3, title: "Green Analytics", desc: "Real-time environmental impact tracking and portfolio management." },
  { icon: Zap, title: "Merchant Integration", desc: "Automatic carbon tax collection on every payment transaction." },
  { icon: TreePine, title: "Nature-Based Solutions", desc: "Supporting reforestation, mangrove restoration, and clean energy." },
];
</script>

<template>
  <div class="min-h-screen bg-gray-950">
    <!-- Hero -->
    <header class="relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-emerald-900/30 via-gray-950 to-earth-900/20"></div>
      <div class="absolute inset-0">
        <div class="absolute top-20 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div class="absolute bottom-20 right-1/4 w-80 h-80 bg-earth-500/10 rounded-full blur-3xl"></div>
      </div>

      <nav class="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center">
            <Leaf class="w-6 h-6 text-white" />
          </div>
          <span class="text-xl font-bold text-white">EcoFlow</span>
        </div>
        <router-link to="/connect" class="btn-primary flex items-center gap-2">
          Launch App <ArrowRight class="w-4 h-4" />
        </router-link>
      </nav>

      <div class="relative z-10 max-w-7xl mx-auto px-8 py-24 text-center">
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm mb-8">
          <Globe class="w-4 h-4" /> Autonomous Carbon Credit Treasury on BSC
        </div>
        <h1 class="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          The Future of<br />
          <span class="bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">Carbon Markets</span>
        </h1>
        <p class="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
          Mint, verify, trade, and retire carbon credits as NFTs. Every transaction builds a greener planet through autonomous treasury management.
        </p>
        <div class="flex items-center justify-center gap-4">
          <router-link to="/connect" class="btn-primary text-lg px-8 py-4 flex items-center gap-2">
            <Leaf class="w-5 h-5" /> Get Started
          </router-link>
          <router-link to="/marketplace" class="btn-secondary text-lg px-8 py-4">
            Explore Marketplace
          </router-link>
        </div>

        <!-- Stats -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-4xl mx-auto">
          <div class="card text-center">
            <p class="text-3xl font-bold text-emerald-400">45.2K</p>
            <p class="text-sm text-gray-500">Tonnes CO₂ Offset</p>
          </div>
          <div class="card text-center">
            <p class="text-3xl font-bold text-emerald-400">2,750</p>
            <p class="text-sm text-gray-500">Credits Issued</p>
          </div>
          <div class="card text-center">
            <p class="text-3xl font-bold text-earth-400">$493K</p>
            <p class="text-sm text-gray-500">Carbon Tax Collected</p>
          </div>
          <div class="card text-center">
            <p class="text-3xl font-bold text-earth-400">128</p>
            <p class="text-sm text-gray-500">Active Projects</p>
          </div>
        </div>
      </div>
    </header>

    <!-- Features -->
    <section class="max-w-7xl mx-auto px-8 py-24">
      <h2 class="text-3xl font-bold text-center text-white mb-4">How EcoFlow Works</h2>
      <p class="text-gray-400 text-center mb-16 max-w-2xl mx-auto">A complete ecosystem for carbon credit management — from project submission to retirement.</p>
      <div class="grid md:grid-cols-3 gap-8">
        <div v-for="f in features" :key="f.title" class="card hover:border-emerald-500/30 transition-colors group">
          <div class="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4 group-hover:bg-emerald-500/20 transition">
            <component :is="f.icon" class="w-6 h-6 text-emerald-400" />
          </div>
          <h3 class="text-lg font-semibold text-white mb-2">{{ f.title }}</h3>
          <p class="text-gray-400 text-sm">{{ f.desc }}</p>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="border-t border-gray-800 py-8 text-center text-gray-500 text-sm">
      <p>🌿 EcoFlow — Autonomous Carbon Credit Treasury | Built for Hackathon 2024</p>
    </footer>
  </div>
</template>
