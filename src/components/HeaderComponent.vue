<template>
  <header class="sticky top-0 z-40 bg-white/90 backdrop-blur-xl shadow-lg border-b border-white/20">
    <div class="max-w-7xl mx-auto px-4 py-5">
      <div class="flex items-center justify-between flex-wrap gap-4">
        <div class="flex items-center gap-4 animate-fadeIn">
          <div class="bg-gradient-to-r from-purple-600 to-indigo-600 p-3 rounded-2xl shadow-lg transform hover:rotate-12 transition-transform">
            <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
            </svg>
          </div>
          <div>
            <h1 class="text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Kompyuter Savodxonligi
            </h1>
            <p class="text-gray-600 font-medium">
              Salom, <span class="text-purple-600 font-bold">{{ userName }}</span>! 👋
            </p>
          </div>
        </div>
        
        <div class="flex items-center gap-6 animate-fadeIn">
          <div class="text-right">
            <p class="text-sm text-gray-600 font-medium">Sizning progressingiz</p>
            <p class="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {{ userProgress }}%
            </p>
          </div>
          <div class="relative">
            <div class="w-20 h-20 rounded-full border-4 border-purple-600 flex items-center justify-center bg-gradient-to-br from-purple-100 to-pink-100 shadow-lg animate-pulse-custom">
              <svg class="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
              </svg>
            </div>
            <div class="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: 'HeaderComponent',
  props: {
    userName: {
      type: String,
      required: true
    },
    userProgress: {
      type: Number,
      required: true
    },
    completedCount: {
      type: Number,
      required: true
    },
    totalLessons: {
      type: Number,
      required: true
    }
  }
};
</script>