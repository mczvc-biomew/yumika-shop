<script setup lang="ts">
interface Product {
  id: number
  name: string
  category: string
  price: number
  image: string
  badge?: string
  description: string
}

interface CartItem {
  product: Product
  quantity: number
}

const categories = [
  'All',
  'Clothing',
  'Accessories',
  'Bags',
  'Lifestyle'
]

const products: Product[] = [
  {
    id: 1,
    name: 'Essential Oversized Shirt',
    category: 'Clothing',
    price: 1290,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=900',
    badge: 'Bestseller',
    description: 'An effortless everyday essential with a relaxed silhouette.'
  },
  {
    id: 2,
    name: 'Minimalist Everyday Bag',
    category: 'Bags',
    price: 1890,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900',
    badge: 'New',
    description: 'A timeless everyday companion with a clean silhouette.'
  },
  {
    id: 3,
    name: 'Classic Summer Outfit',
    category: 'Clothing',
    price: 1590,
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900',
    description: 'Versatile styling designed for effortless everyday wear.'
  },
  {
    id: 4,
    name: 'Signature Sunglasses',
    category: 'Accessories',
    price: 890,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900',
    badge: 'Popular',
    description: 'A sophisticated finishing touch for your everyday look.'
  },
  {
    id: 5,
    name: 'Premium Leather Bag',
    category: 'Bags',
    price: 2490,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=900',
    description: 'A refined accessory with timeless appeal.'
  },
  {
    id: 6,
    name: 'Everyday Minimal Watch',
    category: 'Accessories',
    price: 1790,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900',
    description: 'Minimal design with a distinctive everyday character.'
  },
  {
    id: 7,
    name: 'Relaxed Weekend Style',
    category: 'Clothing',
    price: 1490,
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900',
    description: 'Comfortable styling for your everyday adventures.'
  },
  {
    id: 8,
    name: 'Lifestyle Essentials',
    category: 'Lifestyle',
    price: 990,
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900',
    description: 'Thoughtfully selected pieces for modern living.'
  }
]

if (import.meta.server) {
  useSeo( {
    title: "Yumika's Shop",
    description: "Discover the Yumika Brand Collection. Curated fashion and lifestyle essentials.",
    location: '/yumika-shop/',
    image: '/images/Yumika-Shop.png',
    type: 'WebSite',
    useConfig: true,
    fbid: '1515729449454273'
  });
}

const activeCategory = ref('All')
const cart = ref<CartItem[]>([])
const cartOpen = ref(false)
const mobileMenuOpen = ref(false)
const selectedProduct = ref<Product | null>(null)
const email = ref('')
const subscribed = ref(false)
const announcementVisible = ref(true)

const filteredProducts = computed(() => {
  if (activeCategory.value === 'All') return products

  return products.filter(
    product => product.category === activeCategory.value
  )
})

const cartCount = computed(() =>
  cart.value.reduce((sum, item) => sum + item.quantity, 0)
)

const cartLabel = computed(() =>
  `${cartCount.value} ${cartCount.value === 1 ? 'item' : 'items'}`
)

const cartTotal = computed(() =>
  cart.value.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )
)

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 0
  }).format(price)

function addToCart(product: Product) {
  const existing = cart.value.find(
    item => item.product.id === product.id
  )

  if (existing) {
    existing.quantity++
  } else {
    cart.value.push({
      product,
      quantity: 1
    })
  }

  cartOpen.value = true
  selectedProduct.value = null
}

function updateQuantity(id: number, amount: number) {
  const target = cart.value.find(
    item => item.product.id === id
  )

  if (!target) return

  target.quantity += amount

  if (target.quantity <= 0) {
    removeFromCart(id)
  }
}

function removeFromCart(id: number) {
  cart.value = cart.value.filter(
    item => item.product.id !== id
  )
}

// `alert` is not exposed to Vue templates, so call it from script
function checkout() {
  window.alert('Checkout integration is coming soon!')
}

// Close overlays with Escape and lock page scroll while one is open
function onKeydown(e: KeyboardEvent) {
  if (e.key !== 'Escape') return
  cartOpen.value = false
  selectedProduct.value = null
  mobileMenuOpen.value = false
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})

watch([cartOpen, selectedProduct], ([cartIsOpen, product]) => {
  document.body.style.overflow = cartIsOpen || product ? 'hidden' : ''
})

function subscribe() {
  if (!email.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    return
  }

  subscribed.value = true
  email.value = ''
}
</script>

<template>
  <div class="min-h-screen bg-white text-neutral-900">

    <!-- Announcement -->

    <div
      v-if="announcementVisible"
      class="relative bg-neutral-950 text-white text-center py-3 px-8 text-xs tracking-wider"
    >
      FREE SHIPPING ON ORDERS OVER ₱2,500

      <button
        class="absolute right-5 top-1/2 -translate-y-1/2 opacity-70 hover:opacity-100"
        aria-label="Close announcement"
        @click="announcementVisible = false"
      >
        ✕
      </button>
    </div>

    <!-- Navigation -->

    <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-100">
      <div class="page-container h-20 flex items-center justify-between">

        <!-- Logo -->

        <NuxtLink to="/" class="flex flex-col leading-none">
          <span class="text-2xl font-bold tracking-[0.18em]">
            YUMIKA<span class="text-brand">.</span>
          </span>

          <span class="text-[9px] tracking-[0.3em] text-neutral-400 mt-1">
            BRAND COLLECTION
          </span>
        </NuxtLink>

        <!-- Desktop Navigation -->

        <nav class="hidden md:flex items-center gap-9 text-sm font-medium">
          <a href="#home" class="hover:text-brand transition-colors">Home</a>
          <a href="#collections" class="hover:text-brand transition-colors">Collections</a>
          <a href="#shop" class="hover:text-brand transition-colors">Shop</a>
          <a href="#about" class="hover:text-brand transition-colors">Our Story</a>
        </nav>

        <!-- Actions -->

        <div class="flex items-center gap-5">

          <button
            @click="cartOpen = true"
            class="relative flex items-center gap-2 hover:text-brand transition-colors"
            aria-label="Open shopping cart"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" class="w-6 h-6">
              <path d="M3 3h2l2.5 12.5a2 2 0 002 1.5h8.7a2 2 0 002-1.6L22 8H6" />
              <circle cx="10" cy="21" r="1" />
              <circle cx="18" cy="21" r="1" />
            </svg>

            <span class="hidden sm:block text-sm">Cart</span>

            <span
              v-if="cartCount"
              class="absolute -top-2 -right-3 bg-brand text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center"
            >
              {{ cartCount }}
            </span>
          </button>
          
          <button
            class="yumika-hamburger"
            :class="{ 'is-active': mobileMenuOpen }"
            aria-label="Toggle navigation"
            :aria-expanded="mobileMenuOpen"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>
      </div>

      <!-- Mobile Navigation -->

      <Transition name="menu">
        <div
          v-if="mobileMenuOpen"
          class="md:hidden border-t border-neutral-100 bg-white px-6 py-6 flex flex-col gap-5 text-sm"
        >
          <a href="#home" @click="mobileMenuOpen = false">Home</a>
          <a href="#collections" @click="mobileMenuOpen = false">Collections</a>
          <a href="#shop" @click="mobileMenuOpen = false">Shop</a>
          <a href="#about" @click="mobileMenuOpen = false">Our Story</a>
        </div>
      </Transition>
    </header>

    <!-- Hero -->

    <section id="home" class="page-container pt-6 md:pt-10">

      <div class="relative overflow-hidden rounded-3xl bg-neutral-100 min-h-[520px] md:min-h-[620px] flex items-center">

        <img
          src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1800"
          alt="Yumika fashion collection"
          class="absolute inset-0 w-full h-full object-cover object-center"
        />

        <div class="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent"></div>

        <div class="relative z-10 text-white px-8 md:px-16 max-w-2xl py-20">

          <span class="text-xs tracking-[0.3em] uppercase text-white/80">
            The New Collection
          </span>

          <h1 class="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.05] mt-6">
            Your Style.<br>
            Your Story.<br>
            <span class="text-blue-300">Yumika.</span>
          </h1>

          <p class="text-white/80 mt-6 max-w-md leading-7 text-sm md:text-base">
            Discover thoughtfully curated fashion and lifestyle essentials
            designed to complement your everyday.
          </p>

          <div class="flex flex-wrap gap-4 mt-9">
            <a href="#shop" class="bg-white text-neutral-900 px-8 py-4 rounded-full text-sm font-semibold hover:bg-brand hover:text-white transition-all">
              Explore Collection
            </a>

            <a href="#about" class="border border-white/60 text-white px-8 py-4 rounded-full text-sm hover:bg-white/10 transition-all">
              Discover Yumika
            </a>
          </div>

        </div>

        <div class="absolute bottom-8 right-8 text-white/70 text-xs tracking-widest hidden md:block">
          EST. YUMIKA COLLECTION
        </div>

      </div>
    </section>

    <!-- Brand Introduction -->

    <section class="page-container py-20 md:py-28 text-center">

      <span class="text-brand uppercase text-xs tracking-[0.3em] font-semibold">
        Welcome to Yumika
      </span>

      <h2 class="text-3xl md:text-5xl font-semibold tracking-tight mt-5 leading-tight">
        More than a collection.<br>
        A way of living.
      </h2>

      <p class="text-neutral-500 max-w-xl mx-auto mt-6 leading-7 text-sm md:text-base">
        We believe that great style begins with simplicity.
        Explore pieces that bring together quality, individuality,
        and everyday elegance.
      </p>

    </section>

    <!-- Collections -->

    <section id="collections" class="page-container pb-24">

      <div class="flex items-end justify-between mb-9">
        <div>
          <span class="text-brand text-xs uppercase tracking-[0.25em] font-semibold">
            Explore
          </span>

          <h2 class="section-title mt-3">
            Our Collections
          </h2>
        </div>

        <a href="#shop" class="hidden sm:flex text-sm font-medium items-center gap-2 hover:text-brand">
          View All
          <span>→</span>
        </a>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">

        <a href="#shop" @click="activeCategory = 'Clothing'" class="group relative h-[380px] rounded-2xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            alt="Clothing collection"
          />

          <div class="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent"></div>

          <div class="absolute bottom-7 left-7 text-white">
            <span class="text-xs tracking-widest text-white/70">01 / COLLECTION</span>
            <h3 class="text-2xl font-semibold mt-2">Clothing</h3>
            <span class="text-sm mt-2 inline-block border-b border-white/70 pb-1">Explore →</span>
          </div>
        </a>

        <a href="#shop" @click="activeCategory = 'Accessories'" class="group relative h-[380px] rounded-2xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            alt="Accessories collection"
          />

          <div class="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent"></div>

          <div class="absolute bottom-7 left-7 text-white">
            <span class="text-xs tracking-widest text-white/70">02 / COLLECTION</span>
            <h3 class="text-2xl font-semibold mt-2">Accessories</h3>
            <span class="text-sm mt-2 inline-block border-b border-white/70 pb-1">Explore →</span>
          </div>
        </a>

        <a href="#shop" @click="activeCategory = 'Bags'" class="group relative h-[380px] rounded-2xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=900"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            alt="Bags collection"
          />

          <div class="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent"></div>

          <div class="absolute bottom-7 left-7 text-white">
            <span class="text-xs tracking-widest text-white/70">03 / COLLECTION</span>
            <h3 class="text-2xl font-semibold mt-2">Bags</h3>
            <span class="text-sm mt-2 inline-block border-b border-white/70 pb-1">Explore →</span>
          </div>
        </a>

      </div>
    </section>

    <!-- Product Shop -->

    <section id="shop" class="bg-neutral-50 py-20 md:py-28">

      <div class="page-container">

        <div class="text-center mb-12">
          <span class="text-brand uppercase text-xs tracking-[0.3em] font-semibold">
            The Yumika Edit
          </span>

          <h2 class="section-title mt-3">
            Shop the Collection
          </h2>

          <p class="muted-text mt-4">
            Discover your next everyday favorite.
          </p>
        </div>

        <!-- Filters -->

        <div class="flex flex-wrap justify-center gap-2 mb-10">

          <button
            v-for="category in categories"
            :key="category"
            @click="activeCategory = category"
            class="px-5 py-2.5 rounded-full text-sm transition-all border"
            :class="activeCategory === category
              ? 'bg-neutral-900 text-white border-neutral-900'
              : 'bg-white text-neutral-600 border-neutral-200 hover:border-brand hover:text-brand'"
          >
            {{ category }}
          </button>

        </div>

        <!-- Products -->

        <TransitionGroup
          name="products"
          tag="div"
          class="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
        >

          <article
            v-for="product in filteredProducts"
            :key="product.id"
            class="group"
          >

            <div class="product-card aspect-[3/4]">

              <img
                :src="product.image"
                :alt="product.name"
                loading="lazy"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <span
                v-if="product.badge"
                class="absolute top-3 left-3 bg-white text-neutral-900 text-[10px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full"
              >
                {{ product.badge }}
              </span>

              <!-- Quick Add -->

              <button
                @click="addToCart(product)"
                class="absolute bottom-3 left-3 right-3 bg-white text-neutral-900 rounded-full py-3 text-xs md:text-sm font-semibold opacity-100 md:opacity-0 md:translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-brand hover:text-white"
              >
                + Add to Cart
              </button>

              <!-- Quick View -->

              <button
                @click="selectedProduct = product"
                class="absolute top-3 right-3 bg-white/90 backdrop-blur rounded-full w-9 h-9 flex items-center justify-center hover:bg-brand hover:text-white transition-colors"
                aria-label="Quick view product"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" class="w-4 h-4">
                  <circle cx="10.5" cy="10.5" r="6.5" />
                  <path d="m16 16 5 5M10.5 7v7M7 10.5h7" />
                </svg>
              </button>

            </div>

            <div class="pt-4">
              <p class="text-[10px] uppercase tracking-widest text-neutral-400">
                {{ product.category }}
              </p>

              <h3 class="text-sm font-medium mt-1.5 group-hover:text-brand transition-colors">
                {{ product.name }}
              </h3>

              <p class="font-semibold text-sm mt-2">
                {{ formatPrice(product.price) }}
              </p>
            </div>

          </article>

        </TransitionGroup>

        <div v-if="filteredProducts.length === 0" class="text-center py-16">
          No products found.
        </div>

        <div class="text-center mt-14">
          <button
            @click="activeCategory = 'All'"
            class="btn-outline"
          >
            Explore All Products
            <span>→</span>
          </button>
        </div>

      </div>
    </section>

    <!-- Brand Story -->

    <section id="about" class="page-container py-24 md:py-32">

      <div class="grid md:grid-cols-2 gap-12 md:gap-20 items-center">

        <div class="rounded-3xl overflow-hidden h-[450px]">
          <img
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1100"
            alt="Yumika lifestyle"
            loading="lazy"
            class="w-full h-full object-cover"
          />
        </div>

        <div>
          <span class="text-brand uppercase text-xs tracking-[0.3em] font-semibold">
            Our Philosophy
          </span>

          <h2 class="text-4xl md:text-5xl font-semibold tracking-tight leading-tight mt-5">
            Designed for<br>
            the way you live.
          </h2>

          <p class="text-neutral-500 leading-8 mt-7 text-sm md:text-base">
            Yumika is a celebration of personal expression.
            We bring together carefully selected pieces that
            complement your lifestyle and make everyday moments
            feel a little more special.
          </p>

          <p class="text-neutral-500 leading-8 mt-4 text-sm md:text-base">
            Simple silhouettes. Thoughtful details.
            Timeless inspiration.
          </p>

          <a href="#shop" class="btn-primary mt-8">
            Discover the Collection
            <span>→</span>
          </a>
        </div>

      </div>
    </section>

    <!-- Newsletter -->

    <section class="bg-neutral-950 text-white py-20 md:py-24">

      <div class="page-container text-center max-w-3xl">

        <span class="text-blue-400 uppercase tracking-[0.3em] text-xs font-semibold">
          Stay Connected
        </span>

        <h2 class="text-3xl md:text-5xl font-semibold mt-5">
          A little more Yumika.
        </h2>

        <p class="text-neutral-400 mt-5 text-sm leading-7">
          Get updates on new collections, special releases,
          and exclusive offers.
        </p>

        <form
          @submit.prevent="subscribe"
          class="mt-9 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
        >
          <input
            v-model="email"
            type="email"
            @input="subscribed = false"
            required
            placeholder="Enter your email address"
            class="flex-1 min-w-0 rounded-full bg-white/10 border border-white/15 px-6 py-4 text-sm outline-none focus:border-blue-400 placeholder:text-neutral-500"
          />

          <button
            type="submit"
            class="bg-brand rounded-full px-8 py-4 text-sm font-semibold hover:bg-blue-500 transition-colors"
          >
            Subscribe
          </button>
        </form>

        <p v-if="subscribed" class="text-green-400 text-sm mt-4">
          Thank you for joining the Yumika community!
        </p>

      </div>
    </section>

    <!-- Footer -->

    <footer class="bg-white">

      <div class="page-container py-16">

        <div class="grid grid-cols-2 md:grid-cols-4 gap-10">

          <div class="col-span-2">

            <NuxtLink to="/" class="text-2xl font-bold tracking-[0.18em]">
              YUMIKA<span class="text-brand">.</span>
            </NuxtLink>

            <p class="text-sm text-neutral-500 mt-5 leading-7 max-w-xs">
              Curated for your everyday.
              Discover a collection that celebrates
              individuality and timeless style.
            </p>

          </div>

          <div>
            <h4 class="font-semibold text-sm mb-5">Explore</h4>

            <div class="flex flex-col gap-4 text-sm text-neutral-500">
              <a href="#home" class="hover:text-brand">Home</a>
              <a href="#collections" class="hover:text-brand">Collections</a>
              <a href="#shop" class="hover:text-brand">Shop</a>
              <a href="#about" class="hover:text-brand">Our Story</a>
            </div>
          </div>

          <div>
            <h4 class="font-semibold text-sm mb-5">Information</h4>

            <div class="flex flex-col gap-4 text-sm text-neutral-500">
              <a href="#" class="hover:text-brand">Contact Us</a>
              <a href="#" class="hover:text-brand">Shipping Policy</a>
              <a href="#" class="hover:text-brand">Returns & Exchanges</a>
              <a href="#" class="hover:text-brand">Privacy Policy</a>
            </div>
          </div>

        </div>

        <div class="border-t border-neutral-100 mt-14 pt-7 flex flex-col sm:flex-row justify-between gap-4 text-xs text-neutral-400">
          <p>© {{ new Date().getFullYear() }} Yumika Brand Collection. All rights reserved.</p>
          <p>Curated for Your Everyday.</p>
        </div>

      </div>
    </footer>

    <!-- Cart Overlay -->

    <Transition name="cart">
      <div
        v-if="cartOpen"
        @click.self="cartOpen = false"
        class="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
      >

        <aside
          class="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col"
        >

            <div class="flex items-center justify-between p-6 border-b border-neutral-100">

              <div>
                <h2 class="text-xl font-semibold">Your Cart</h2>
                <p class="text-xs text-neutral-400 mt-1">
                  {{ cartLabel }}
                </p>
              </div>

              <button
                @click="cartOpen = false"
                class="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200"
                aria-label="Close cart"
              >
                ✕
              </button>

            </div>

            <div v-if="cart.length === 0" class="flex-1 flex flex-col items-center justify-center text-center p-8">

              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" class="w-14 h-14 text-neutral-300">
                <path d="M3 3h2l2.5 12.5a2 2 0 002 1.5h8.7a2 2 0 002-1.6L22 8H6" />
                <circle cx="10" cy="21" r="1" />
                <circle cx="18" cy="21" r="1" />
              </svg>

              <h3 class="font-semibold text-lg mt-5">
                Your cart is empty
              </h3>

              <p class="text-sm text-neutral-400 mt-2">
                Discover something you love.
              </p>

              <button
                @click="cartOpen = false"
                class="btn-primary mt-6"
              >
                Continue Shopping
              </button>

            </div>

            <div v-else class="flex-1 overflow-y-auto p-6 space-y-6">

              <div
                v-for="item in cart"
                :key="item.product.id"
                class="flex gap-4"
              >

                <img
                  :src="item.product.image"
                  :alt="item.product.name"
                  class="w-24 h-28 object-cover rounded-xl bg-neutral-100"
                />

                <div class="flex-1 min-w-0">

                  <div class="flex justify-between gap-2">
                    <h3 class="text-sm font-medium">
                      {{ item.product.name }}
                    </h3>

                    <button
                      @click="removeFromCart(item.product.id)"
                      class="text-neutral-400 hover:text-red-500"
                      aria-label="Remove product"
                    >
                      ✕
                    </button>
                  </div>

                  <p class="font-semibold text-sm mt-2">
                    {{ formatPrice(item.product.price) }}
                  </p>

                  <div class="flex items-center gap-4 mt-4">

                    <div class="flex items-center border border-neutral-200 rounded-full">

                      <button
                        @click="updateQuantity(item.product.id, -1)"
                        class="px-3 py-1 hover:text-brand"
                      >
                        −
                      </button>

                      <span class="text-xs">{{ item.quantity }}</span>

                      <button
                        @click="updateQuantity(item.product.id, 1)"
                        class="px-3 py-1 hover:text-brand"
                      >
                        +
                      </button>

                    </div>

                    <span class="text-xs text-neutral-400">
                      {{ formatPrice(item.product.price * item.quantity) }}
                    </span>

                  </div>

                </div>
              </div>

            </div>

            <div v-if="cart.length" class="border-t border-neutral-100 p-6">

              <div class="flex justify-between text-sm mb-3">
                <span class="text-neutral-500">Subtotal</span>
                <span class="font-semibold">{{ formatPrice(cartTotal) }}</span>
              </div>

              <p class="text-xs text-neutral-400 mb-5">
                Shipping and taxes calculated at checkout.
              </p>

              <button
                class="w-full btn-primary py-4"
                @click="checkout"
              >
                Proceed to Checkout
                <span>→</span>
              </button>

            </div>

        </aside>

      </div>
    </Transition>

    
    <!-- Quick View Modal -->
    <Transition name="fade">
      <div
        v-if="selectedProduct"
        @click.self="selectedProduct = null"
        class="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex items-start md:items-center justify-center p-3 sm:p-4 overflow-y-auto overflow-x-hidden"
      >
        <div
          class="relative bg-white rounded-2xl md:rounded-3xl overflow-hidden w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 my-auto shrink-0 shadow-2xl"
        >
          <!-- Close Button -->
          <button
            @click="selectedProduct = null"
            class="absolute right-3 top-3 md:right-4 md:top-4 z-20 bg-white/95 backdrop-blur rounded-full w-10 h-10 shadow-lg flex items-center justify-center text-brand hover:bg-brand hover:text-white transition-all duration-300"
            aria-label="Close product details"
          >
            <span class="text-lg leading-none">✕</span>
          </button>
          
          <!-- Product Image -->
          <div class="w-full h-[260px] sm:h-[340px] md:h-full md:min-h-[480px] bg-neutral-100">
            <img
              :src="selectedProduct.image"
              :alt="selectedProduct.name"
              class="w-full h-full object-cover object-center"
            />
          </div>
          
          <!-- Product Information -->
          <div
            class="p-5 sm:p-7 md:p-10 flex flex-col justify-center min-w-0"
          >
            <span class="text-brand uppercase text-xs tracking-[0.2em] font-semibold">
              {{ selectedProduct.category }}
            </span>
            
            <h2
              class="text-2xl md:text-3xl font-semibold mt-3 leading-tight text-neutral-900 break-words"
            >
              {{ selectedProduct.name }}
            </h2>
            
            <p class="text-xl font-semibold mt-4 text-brand">
              {{ formatPrice(selectedProduct.price) }}
            </p>

            <p class="text-sm text-neutral-500 leading-7 mt-4">
              {{ selectedProduct.description }}
            </p>
            
            <!-- Add to Cart -->
            <button
              @click="addToCart(selectedProduct)"
              class="btn-primary mt-7 w-full min-h-[48px] flex items-center justify-center gap-3"
            >
              Add to Cart
              <span>→</span>
            </button>
          </div>
        </div>
      </div>
    </Transition>


  </div>
</template>

<style>
html {
  scroll-behavior: smooth;
  scroll-padding-top: 6rem; /* keep anchor targets clear of the sticky header */
}

body {
  margin: 0;
  font-family: Inter, ui-sans-serif, system-ui, sans-serif;
}

.products-enter-active,
.products-leave-active {
  transition: all 0.3s ease;
}

.products-enter-from,
.products-leave-to {
  opacity: 0;
  transform: translateY(15px);
}

.products-move {
  transition: transform 0.3s ease;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.25s ease, transform 0.3s ease;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.cart-enter-active,
.cart-leave-active {
  transition: opacity 0.25s ease;
}

.cart-enter-active aside,
.cart-leave-active aside {
  transition: transform 0.3s ease;
}

.cart-enter-from,
.cart-leave-to {
  opacity: 0;
}

.cart-enter-from aside,
.cart-leave-to aside {
  transform: translateX(100%);
}



</style>