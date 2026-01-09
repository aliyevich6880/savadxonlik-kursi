<template>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
    <div class="glass rounded-2xl p-6 hover-lift animate-fadeIn">
      <div class="flex items-center gap-4">
        <div class="bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-xl">
          <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
          </svg>
        </div>
        <div>
          <p class="text-gray-600 font-medium">Jami Darslar</p>
          <p class="text-3xl font-bold text-gray-900">{{ totalLessons }}</p>
        </div>
      </div>
    </div>
    
    <div class="glass rounded-2xl p-6 hover-lift animate-fadeIn" style="animation-delay: 0.1s;">
      <div class="flex items-center gap-4">
        <div class="bg-gradient-to-br from-green-500 to-emerald-600 p-4 rounded-xl">
          <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        </div>
        <div>
          <p class="text-gray-600 font-medium">Tugatilgan</p>
          <p class="text-3xl font-bold text-gray-900">{{ completedCount }}</p>
        </div>
      </div>
    </div>
    
    <div class="glass rounded-2xl p-6 hover-lift animate-fadeIn" style="animation-delay: 0.2s;">
      <div class="flex items-center gap-4">
        <div class="bg-gradient-to-br from-purple-500 to-pink-600 p-4 rounded-xl">
          <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
          </svg>
        </div>
        <div>
          <p class="text-gray-600 font-medium">Qolgan</p>
          <p class="text-3xl font-bold text-gray-900">{{ totalLessons - completedCount }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'StatsCards',
  props: {
    totalLessons: {
      type: Number,
      required: true
    },
    completedCount: {
      type: Number,
      required: true
    }
  }
};
</script>

<style scoped>
.glass {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
}

.hover-lift {
  transition: all 0.3s ease;
}

.hover-lift:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}
</style>