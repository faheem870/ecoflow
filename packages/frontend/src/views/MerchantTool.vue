<script setup lang="ts">
import { ref, onMounted } from "vue";
import { CreditCard, Store, DollarSign, Leaf, Plus } from "lucide-vue-next";
import api from "@/utils/api";

const merchants = ref<any[]>([]);
const payments = ref<any[]>([]);
const showRegister = ref(false);
const registerForm = ref({ name: "", category: "" });
const payForm = ref({ merchantId: "", amount: 0 });

async function load() {
  const [mRes, pRes] = await Promise.all([api.get("/merchants"), api.get("/payments")]);
  merchants.value = mRes.data;
  payments.value = pRes.data;
}

async function registerMerchant() {
  await api.post("/merchants", registerForm.value);
  showRegister.value = false;
  registerForm.value = { name: "", category: "" };
  await load();
}

async function makePayment() {
  const carbonTax = payForm.value.amount * 0.02;
  await api.post("/payments", { merchantId: payForm.value.merchantId, amount: payForm.value.amount, carbonTax });
  payForm.value = { merchantId: "", amount: 0 };
  await load();
}

onMounted(load);
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-2xl font-bold text-white flex items-center gap-2"><CreditCard class="w-7 h-7 text-emerald-400" /> Merchant Tool</h1>
        <p class="text-gray-400 mt-1">Green payments with automatic carbon tax</p>
      </div>
      <button @click="showRegister = !showRegister" class="btn-primary flex items-center gap-2"><Plus class="w-4 h-4" /> Register Merchant</button>
    </div>

    <!-- Register -->
    <div v-if="showRegister" class="card mb-8">
      <h2 class="text-lg font-semibold text-white mb-4">Register as Merchant</h2>
      <div class="grid md:grid-cols-2 gap-4">
        <input v-model="registerForm.name" class="input-field" placeholder="Business name" />
        <input v-model="registerForm.category" class="input-field" placeholder="Category (e.g. Food & Beverage)" />
      </div>
      <button @click="registerMerchant" class="btn-primary mt-4">Register</button>
    </div>

    <!-- Pay -->
    <div class="card mb-8">
      <h2 class="text-lg font-semibold text-white mb-4 flex items-center gap-2"><DollarSign class="w-5 h-5 text-earth-400" /> Make a Green Payment</h2>
      <div class="grid md:grid-cols-3 gap-4">
        <select v-model="payForm.merchantId" class="input-field">
          <option value="" disabled>Select merchant</option>
          <option v-for="m in merchants" :key="m.id" :value="m.id">{{ m.name }}</option>
        </select>
        <input v-model.number="payForm.amount" class="input-field" type="number" placeholder="Amount (eUSD)" />
        <button @click="makePayment" class="btn-primary">Pay (2% carbon tax)</button>
      </div>
      <p v-if="payForm.amount > 0" class="text-sm text-gray-400 mt-2">
        Carbon tax: <span class="text-emerald-400 font-medium">${{ (payForm.amount * 0.02).toFixed(2) }}</span> → Treasury
      </p>
    </div>

    <!-- Merchants -->
    <h2 class="text-lg font-semibold text-white mb-4">Registered Merchants</h2>
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
      <div v-for="m in merchants" :key="m.id" class="card">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-lg bg-earth-500/10 flex items-center justify-center"><Store class="w-5 h-5 text-earth-400" /></div>
          <div><p class="font-semibold text-white">{{ m.name }}</p><p class="text-xs text-gray-500">{{ m.category }}</p></div>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <div class="bg-gray-800/50 rounded-lg p-2 text-center"><p class="text-sm font-bold text-white">${{ m.totalReceived?.toLocaleString() }}</p><p class="text-xs text-gray-500">Received</p></div>
          <div class="bg-gray-800/50 rounded-lg p-2 text-center"><p class="text-sm font-bold text-emerald-400">${{ m.totalCarbonTax?.toLocaleString() }}</p><p class="text-xs text-gray-500">Carbon Tax</p></div>
        </div>
      </div>
    </div>

    <!-- Recent Payments -->
    <h2 class="text-lg font-semibold text-white mb-4">Recent Payments</h2>
    <div class="card overflow-hidden">
      <table class="w-full text-sm">
        <thead><tr class="text-left text-gray-500 border-b border-gray-800"><th class="pb-3">Merchant</th><th class="pb-3">Amount</th><th class="pb-3">Carbon Tax</th><th class="pb-3">Payer</th></tr></thead>
        <tbody>
          <tr v-for="p in payments" :key="p.id" class="border-b border-gray-800/50">
            <td class="py-3 text-white">{{ p.merchant?.name }}</td>
            <td class="py-3 text-gray-300">${{ p.amount }}</td>
            <td class="py-3 text-emerald-400">${{ p.carbonTax }}</td>
            <td class="py-3 text-gray-500 font-mono text-xs">{{ p.payerWallet?.slice(0,10) }}...</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
