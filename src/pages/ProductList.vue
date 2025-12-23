<script setup>
import { onMounted } from "vue";
import useShoeStore from "../stores/shoeStore";

const store = useShoeStore();

onMounted(() => {
  store.loadProducts();
});
</script>

<template>
    <div class="p-4 w-full flex flex-col gap-10">
        <div class="flex gap-4 w-full items-center justify-between">
            <input class="w-4/5 bg-neutral-100 text-neutral-700 px-4 py-1 rounded-sm" type="text" v-model="store.searchTerm" placeholder="Search..." />
            <label><input type="checkbox" v-model="store.onlyAvailable" /> Only in stock</label>
        </div>

        <!-- Color Filter button -->
        <div class="flex gap-4">
            <button
                class="bg-transparent rounded-full border border-neutral-100"
                v-for="c in store.availableColors"
                :key="c"
                @click="store.toggleColor(c)"
                :class="{ active: store.selectedColors.includes(c) }"
            >
                {{ c }}
            </button>
        </div>


        <!-- Product List -->
        <div class="flex gap-6 flex-wrap">
          <div 
            v-for="product in store.filteredProducts" 
            :key="product.id" 
            class="w-80 h-80 bg-neutral-70 p-4 rounded-md flex flex-col items-center justify-center"
          >
            <router-link :to="`/product/${product.id}`">
              <img :src="product.image" alt="" class="w-60 h-60" />
              <div class="flex justify-between items-center mt-2">
                <div class="flex flex-col">
                  <h3 class="text-lg font-semibold text-slate-100 text-start mx-w-3/5">{{ product.name }}</h3>
                  <p class="text-xs font-normal text-slate-500 text-start">{{ product.brand }}</p>
                </div>
                <p class="text-end text-sm font-semibold text-neutral-50 self-end flex-nowrap">₹ {{ product.price }}</p>
              </div>
            </router-link>
          </div>
        </div>
    </div>
</template>