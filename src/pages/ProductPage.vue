<script setup>
    import { ref, onMounted } from "vue";
    import { useRoute } from "vue-router";
    import useShoeStore from "../stores/shoeStore";

    const route = useRoute();
    const productStore = useShoeStore();

    const product = ref(null);

    onMounted(async () => {
      if (productStore.products.length === 0) {
        await productStore.loadProducts();
      }

      const id = Number(route.params.id);
      product.value = productStore.getProductById(id);
    });
</script>


<template>
  <div class="p-4 w-full flex flex-col relative">
    <router-link :to="`/`">
      <button class="absolute top-10 left-10 bg-slate-500! text-slate-900! rounded-md px-6 py-2">Home</button>
    </router-link>

    <div v-if="product" class="flex gap-20 p-6">
      <div class="flex items-center justify-center">
        <img :src="product.image" alt="" class="w-100 h-100" />
      </div>

      <div class="flex flex-col gap-3 justify-between items-start">
        <div class="flex items-start gap-2 flex-col">
          <h1 class="text-4xl text-neutral-100 font-semibold">{{ product.name }}</h1>
          <p class="text-sm text-neutral-300 font-normal italic">{{ product.brand }}</p>
          <p class="px-8 py-1 rounded-sm bg-neutral-100 text-neutral-800 w-fit">{{ product.category }}</p>
        </div>

        <div class="flex gap-2 items-center">
          <h3 class="text-neutral-100">Available Sizes: </h3>
          <div class="flex gap-3">
            <button 
              class="bg-neutral-200! text-neutral-800! p-1! w-8! h-8! rounded-full!"
              v-for="size in product.sizesAvailable" 
              :key="size"
              :class="{ active: selectedSize === size }"
              @click="selectedSize = size"
            >
              {{ size }}
            </button>
          </div>
        </div>

        <div class="colors">
          <h3>Colors Available: </h3>
          <div class="flex gap-1">
            <button 
              class="w-8 h-4 rounded-sm"
              v-for="color in product.colorsAvailable" 
              :key="color"
              :style="{ background: color.toLowerCase() }"
              :class="{ selected: selectedColor === color }"
              @click="selectedColor = color"
            ></button>
          </div>
        </div>

        <p class="stock" :class="{ out: !product.inStock }">
          {{ product.inStock ? "In stock" : "Out of stock" }}
        </p>
        
        <div class="flex flex-col gap-2">
          <p class="text-lg text-neutral-100 font-normal text-start">
            {{ product.description }}
          </p>

          <p class="text-3xl text-neutral-100 font-semibold text-start">₹ {{ product.price }}</p>
        </div>

        <button 
          class="add-cart-btn" 
          :disabled="!product.inStock"
        >
          Add to Cart
        </button>
      </div>
    </div>

    <div v-else class="text-center text-white mt-20 text-xl">
      Loading product...
    </div>
  </div>
</template>