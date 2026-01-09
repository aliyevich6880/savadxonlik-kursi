<template>
  <div class="fixed inset-0 bg-gradient-to-br from-purple-900/95 via-pink-900/95 to-indigo-900/95 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-fadeIn">
    <div class="glass rounded-3xl shadow-2xl p-12 max-w-lg w-full transform hover:scale-105 transition-all duration-300">
      <div class="text-center mb-8">
        <div class="relative w-28 h-28 mx-auto mb-6">
          <div class="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 rounded-full animate-pulse"></div>
          <div class="absolute inset-1 bg-white rounded-full flex items-center justify-center">
            <svg class="w-14 h-14 text-purple-600 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
            </svg>
          </div>
        </div>
        
        <h1 class="text-5xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent mb-4 animate-slideDown">
          Xush Kelibsiz! 🎉
        </h1>
        <p class="text-gray-700 text-xl font-bold mb-2">Kompyuter Savodxonligi va</p>
        <p class="text-gray-700 text-xl font-bold mb-3">Frontend Dasturlash Kursi</p>
        <div class="inline-block bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg animate-pulse">
          ⭐ 0 dan Professional gacha
        </div>
      </div>
      
      <div class="space-y-4">
        <div class="relative">
          <input 
            v-model="userName"
            @keyup.enter="handleStart"
            type="text" 
            placeholder="✨ Ismingizni kiriting..." 
            class="w-full px-6 py-5 border-3 border-purple-300 rounded-2xl focus:border-purple-600 focus:ring-4 focus:ring-purple-200 outline-none text-lg font-semibold transition-all shadow-lg"
          />
          <div class="absolute right-4 top-1/2 transform -translate-y-1/2">
            <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
            </svg>
          </div>
        </div>
        
        <button 
          @click="handleStart"
          :disabled="!userName.trim()"
          class="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 text-white py-5 rounded-2xl font-black text-xl hover:shadow-2xl transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none relative overflow-hidden group"
        >
          <span class="relative z-10 flex items-center justify-center gap-2">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
            Kursni Boshlash
          </span>
          <div class="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
        </button>

        <div class="grid grid-cols-3 gap-3 pt-4">
          <div class="text-center p-3 bg-blue-50 rounded-xl">
            <p class="text-2xl font-black text-blue-600">15+</p>
            <p class="text-xs text-gray-600 font-semibold">Darslar</p>
          </div>
          <div class="text-center p-3 bg-green-50 rounded-xl">
            <p class="text-2xl font-black text-green-600">100%</p>
            <p class="text-xs text-gray-600 font-semibold">Bepul</p>
          </div>
          <div class="text-center p-3 bg-purple-50 rounded-xl">
            <p class="text-2xl font-black text-purple-600">∞</p>
            <p class="text-xs text-gray-600 font-semibold">Kirish</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'WelcomeModal',
  data() {
    return {
      userName: ''
    };
  },
  methods: {
    handleStart() {
      if (this.userName.trim()) {
        this.$emit('start', this.userName.trim());
      }
    }
  },
  mounted() {
    // Focus input when mounted
    this.$nextTick(() => {
      const input = this.$el.querySelector('input');
      if (input) input.focus();
    });
  }
};
</script>

<style scoped>
.glass {
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(20px);
  border: 2px solid rgba(255, 255, 255, 0.3);
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.5s ease-out;
}

.animate-slideDown {
  animation: slideDown 0.6s ease-out;
}

.border-3 {
  border-width: 3px;
}
</style>