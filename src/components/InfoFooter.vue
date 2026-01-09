<template>
  <div class="mt-12 glass rounded-3xl p-10 hover-lift animate-fadeIn shadow-2xl border border-white/20">
    <div class="flex items-start gap-8 flex-wrap">
      <!-- Icon -->
      <div class="flex-shrink-0">
        <div class="relative">
          <div class="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl blur-lg opacity-50 animate-pulse"></div>
          <div class="relative bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600 p-5 rounded-2xl shadow-xl transform hover:rotate-12 hover:scale-110 transition-all duration-300">
            <svg class="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
        </div>
      </div>
      
      <!-- Content -->
      <div class="flex-1 min-w-0">
        <h3 class="text-3xl font-black text-gray-900 mb-4 flex items-center gap-3">
          <span class="text-4xl">📚</span>
          Kurs Haqida
        </h3>
        
        <p class="text-gray-700 leading-relaxed text-lg font-medium mb-8">
          Bu to'liq kurs sizni kompyuterning asosiy tushunchalaridan tortib professional Frontend dasturchisi 
          darajasiga olib chiqadi. Har bir darsda amaliy mashqlar, testlar va real loyihalar mavjud. 
          Kurs oxirida siz HTML, CSS, JavaScript dan foydalanib to'liq funksional web sahifalar va web 
          ilovalar yaratishni o'rganasiz! 💻✨
        </p>
        
        <!-- Features Grid -->
        <div class="grid md:grid-cols-2 gap-6 mb-8">
          <div class="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100 hover:shadow-lg transition-shadow">
            <div class="flex items-center gap-3 mb-3">
              <div class="bg-blue-500 p-2 rounded-lg">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
              </div>
              <h4 class="font-black text-lg text-gray-900">15+ Darslar</h4>
            </div>
            <p class="text-gray-600 font-medium">Kompyuter asoslaridan tortib dasturlashgacha</p>
          </div>
          
          <div class="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-100 hover:shadow-lg transition-shadow">
            <div class="flex items-center gap-3 mb-3">
              <div class="bg-green-500 p-2 rounded-lg">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <h4 class="font-black text-lg text-gray-900">Amaliy Testlar</h4>
            </div>
            <p class="text-gray-600 font-medium">Har bir dars oxirida bilimingizni tekshiring</p>
          </div>
          
          <div class="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-100 hover:shadow-lg transition-shadow">
            <div class="flex items-center gap-3 mb-3">
              <div class="bg-purple-500 p-2 rounded-lg">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                </svg>
              </div>
              <h4 class="font-black text-lg text-gray-900">Sertifikat</h4>
            </div>
            <p class="text-gray-600 font-medium">Kurs tugagach rasmiy sertifikat oling</p>
          </div>
          
          <div class="bg-gradient-to-br from-orange-50 to-amber-50 p-6 rounded-2xl border border-orange-100 hover:shadow-lg transition-shadow">
            <div class="flex items-center gap-3 mb-3">
              <div class="bg-orange-500 p-2 rounded-lg">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <h4 class="font-black text-lg text-gray-900">100% Bepul</h4>
            </div>
            <p class="text-gray-600 font-medium">Barcha darslar mutlaqo bepul</p>
          </div>
        </div>
        
        <!-- Keyboard Shortcuts -->
        <div class="bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 rounded-3xl p-8 border-2 border-purple-200 shadow-lg">
          <div class="flex items-center gap-3 mb-6">
            <div class="bg-gradient-to-br from-purple-600 to-pink-600 p-3 rounded-xl">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
              </svg>
            </div>
            <h4 class="text-2xl font-black text-gray-900">⌨️ Klaviatura Shortcutlar</h4>
          </div>
          
          <div class="grid md:grid-cols-2 gap-4">
            <div class="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <kbd class="px-4 py-2 bg-gradient-to-br from-gray-200 to-gray-300 border-2 border-gray-400 rounded-lg font-mono text-sm font-black shadow-md">Esc</kbd>
              <span class="text-gray-700 font-bold">Modalni yopish</span>
            </div>
            
            <div class="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <kbd class="px-4 py-2 bg-gradient-to-br from-gray-200 to-gray-300 border-2 border-gray-400 rounded-lg font-mono text-sm font-black shadow-md">Enter</kbd>
              <span class="text-gray-700 font-bold">Tasdiqlash</span>
            </div>
            
            <div class="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div class="flex items-center gap-2">
                <kbd class="px-3 py-2 bg-gradient-to-br from-gray-200 to-gray-300 border-2 border-gray-400 rounded-lg font-mono text-sm font-black shadow-md">Ctrl</kbd>
                <span class="text-gray-700 font-black">+</span>
                <kbd class="px-3 py-2 bg-gradient-to-br from-gray-200 to-gray-300 border-2 border-gray-400 rounded-lg font-mono text-sm font-black shadow-md">S</kbd>
              </div>
              <span class="text-gray-700 font-bold">Saqlash</span>
            </div>
            
            <div class="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <kbd class="px-4 py-2 bg-gradient-to-br from-gray-200 to-gray-300 border-2 border-gray-400 rounded-lg font-mono text-sm font-black shadow-md">Space</kbd>
              <span class="text-gray-700 font-bold">Keyingi sahifa</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'InfoFooter'
};
</script>

<style scoped>
.glass {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.3);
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

.animate-fadeIn {
  animation: fadeIn 0.6s ease-out;
}
</style>