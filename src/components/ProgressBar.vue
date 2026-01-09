<template>
  <div class="glass rounded-3xl p-8 mb-8 hover-lift animate-fadeIn border-l-4 border-purple-500" style="animation-delay: 0.3s;">
    <div class="flex justify-between items-center mb-6 flex-wrap gap-4">
      <div class="flex items-center gap-4">
        <div class="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-xl shadow-lg">
          <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
          </svg>
        </div>
        <div>
          <h3 class="text-3xl font-black text-gray-900 mb-1">Umumiy Progress</h3>
          <p class="text-gray-600 font-semibold flex items-center gap-2">
            <span v-if="userProgress < 30">🚀 Boshlandi! Davom eting!</span>
            <span v-else-if="userProgress < 70">💪 Ajoyib! Davom eting!</span>
            <span v-else-if="userProgress < 100">🔥 Deyarli tugadi! Zo'r!</span>
            <span v-else>🎉 Mukammal! Barcha darslar tugallandi!</span>
          </p>
        </div>
      </div>
      
      <div class="text-right">
        <p class="text-6xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent leading-none mb-2">
          {{ userProgress }}%
        </p>
        <p class="text-sm text-gray-600 font-bold">
          <span class="text-green-600 font-black">{{ completedCount }}</span> 
          / 
          <span class="text-gray-800 font-black">{{ totalLessons }}</span> 
          dars tugallandi
        </p>
      </div>
    </div>
    
    <!-- Progress Bar -->
    <div class="relative">
      <!-- Background -->
      <div class="relative w-full bg-gray-200 rounded-full h-8 overflow-hidden shadow-inner">
        <!-- Animated gradient bar -->
        <div 
          class="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 rounded-full transition-all duration-1000 ease-out shadow-lg overflow-hidden"
          :style="{width: userProgress + '%'}"
        >
          <!-- Shine effect -->
          <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shine"></div>
          
          <!-- Pulse effect -->
          <div class="absolute inset-0 bg-white opacity-20 animate-pulse"></div>
        </div>
        
        <!-- Progress text inside bar -->
        <div class="absolute inset-0 flex items-center justify-center">
          <span class="text-white font-black text-sm drop-shadow-lg">
            {{ completedCount }} / {{ totalLessons }}
          </span>
        </div>
      </div>
      
      <!-- Milestone markers -->
      <div class="absolute top-0 w-full h-8 flex items-center">
        <div 
          v-for="milestone in [25, 50, 75, 100]" 
          :key="milestone"
          class="absolute transform -translate-x-1/2 flex flex-col items-center"
          :style="{left: milestone + '%'}"
        >
          <div 
            :class="[
              'w-3 h-3 rounded-full border-2 border-white transition-all duration-300',
              userProgress >= milestone ? 'bg-yellow-400 shadow-lg scale-125' : 'bg-gray-300'
            ]"
          ></div>
        </div>
      </div>
    </div>
    
    <!-- Milestones info -->
    <div class="flex justify-between mt-4 px-1">
      <div 
        v-for="(milestone, index) in milestones" 
        :key="index"
        :class="[
          'text-center px-3 py-2 rounded-lg transition-all duration-300',
          userProgress >= milestone.value ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
        ]"
      >
        <p class="text-2xl mb-1">{{ milestone.icon }}</p>
        <p class="text-xs font-bold">{{ milestone.value }}%</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProgressBar',
  props: {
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
  },
  data() {
    return {
      milestones: [
        { value: 25, icon: '🌱' },
        { value: 50, icon: '🌿' },
        { value: 75, icon: '🌳' },
        { value: 100, icon: '🏆' }
      ]
    };
  }
};
</script>

<style scoped>
.glass {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.15);
}

.hover-lift {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.hover-lift:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px 0 rgba(31, 38, 135, 0.25);
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes shine {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.6s ease-out;
}

.animate-shine {
  animation: shine 2s ease-in-out infinite;
}
</style>