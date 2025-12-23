import { defineStore } from 'pinia'
import shoeData from '../assets/shoes.json'

const useShoeStore = defineStore('shoeStore', {
    state: () => ({
        products: [],
        searchTerm: '',
        selectedColors: [],
        selectedSizes: [],
        selectedCategories: [],
        onlyAvailable: false,
        sortBy: null,
    }),
    getters: {
        availableColors(state) {
            const set = new Set()
            state.products.forEach(p => p.colorsAvailable.forEach(c => set.add(c)))
            return Array.from(set).sort();
        },
        availableSizes(state) {
            const set = new Set()
            state.products.forEach(p => p.sizesAvailable.forEach(s => set.add(s)))
            return Array.from(set).sort((a, b) => a - b)
        },
        availableCategories(state) {
            const set = new Set()
            state.products.forEach(p => set.add(p.category))
            return Array.from(set).sort()
        },
        filteredProducts(state) {
            const term = state.searchTerm?.trim().toLowerCase()
            let list = state.products.slice()
            
            // availability filter
            if (state.onlyAvailable) {
                list = list.filter(p => p.inStock === true)
            }

            // category filter
            if (state.selectedCategories.length) {
                const cats = state.selectedCategories.map(c => c.toLowerCase())
                list = list.filter(p => cats.includes(p.category.toLowerCase()))
            }

            // color filter
            if (state.selectedColors.length) {
                const selColors = state.selectedColors.map(c => c.toLowerCase())
                list = list.filter(p => p.colorsAvailable.some(pc => selColors.includes(pc.toLowerCase())))
            }

            // size filter
            if (state.selectedSizes.length) {
                const selSizes = state.selectedSizes.map(s => Number(s))
                list = list.filter(p => p.sizesAvailable.some(sz => (selSizes.includes(Number(sz)))))
            }

            if (term) {
                list = list.filter(p => 
                    (p.name && p.name.toLowerCase().includes(term)) ||
                    (p.brand && p.brand.toLowerCase().includes(term)) ||
                    (p.description && p.description.toLowerCase().includes(term))
                )
            }

            // sorting
            if (state.sortBy === 'priceAsc') {
                list.sort((a, b) => a.price - b.price)
            } else if (state.sortBy === 'priceDesc') {
                list.sort((a, b) => b.price - a.price)
            } else if (state.sortBy === 'name') {
                list.sort((a, b) => a.name.localeCompare(b.name))
            }

            return list;
        }
    },
    actions: {
        loadProducts(data = null) {
            if (data && Array.isArray(data)) {
                this.products = data
            } else {
                // default: imported JSON
                this.products = shoeData.slice()
            }
        },
        getProductById(id) {
            const pid = Number(id);
            return this.products.find(p => Number(p.id) === pid) || null;
        },
        setSearchTerm(term) {
            this.searchTerm = term;
        },
        toggleColor(color) {
            const i = this.selectedColors.indexOf(color);
            if (i === -1) this.selectedColors.push(color);
            else this.selectedColors.splice(i, 1);
        },
        toggleSize(size) {
            const s = Number(size);
            const i = this.selectedSizes.indexOf(s);
            if (i === -1) this.selectedSizes.push(s);
            else this.selectedSizes.splice(i, 1);
        },
        toggleCategory(category) {
            const i = this.selectedCategories.indexOf(category);
            if (i === -1) this.selectedCategories.push(category);
            else this.selectedCategories.splice(i, 1);
        },
        setOnlyAvailable(value) {
            this.onlyAvailable = !!value;
        },
        setSort(sortKey) {
            this.sortBy = sortKey;
        },
        clearFilters() {
            this.searchTerm = '';
            this.selectedColors = [];
            this.selectedSizes = [];
            this.selectedCategories = [];
            this.onlyAvailable = false;
            this.sortBy = null;
        },
        setProductStock(id, inStock) {
            const product = this.getProductById(id);
            if (product) {
                product.inStock = !!inStock;
            }
        },
        addOrUpdateProduct(product) {
            const idx= this.products.findIndex(p => p.id === product.id);
            if (idx === -1) this.products.push(product);
            else this.products.splice(idx, 1, product);
        }
    }
})

export default useShoeStore