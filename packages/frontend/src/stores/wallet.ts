import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { BrowserProvider } from "ethers";
import api from "@/utils/api";

export const useWalletStore = defineStore("wallet", () => {
  const address = ref<string | null>(localStorage.getItem("ecoflow_wallet"));
  const role = ref<string>(localStorage.getItem("ecoflow_role") || "buyer");
  const token = ref<string | null>(localStorage.getItem("ecoflow_token"));
  const isConnected = computed(() => !!address.value && !!token.value);
  const darkMode = ref(true);

  async function connect(selectedRole: string) {
    if (!(window as any).ethereum) throw new Error("MetaMask not found");
    const provider = new BrowserProvider((window as any).ethereum);
    const accounts = await provider.send("eth_requestAccounts", []);
    const wallet = accounts[0];
    const { data } = await api.post("/auth/connect-wallet", { wallet, role: selectedRole });
    address.value = data.wallet;
    role.value = data.role;
    token.value = data.token;
    localStorage.setItem("ecoflow_wallet", data.wallet);
    localStorage.setItem("ecoflow_role", data.role);
    localStorage.setItem("ecoflow_token", data.token);
  }

  function disconnect() {
    address.value = null;
    role.value = "buyer";
    token.value = null;
    localStorage.removeItem("ecoflow_wallet");
    localStorage.removeItem("ecoflow_role");
    localStorage.removeItem("ecoflow_token");
  }

  function toggleDark() {
    darkMode.value = !darkMode.value;
    document.documentElement.classList.toggle("dark", darkMode.value);
  }

  return { address, role, token, isConnected, darkMode, connect, disconnect, toggleDark };
});
