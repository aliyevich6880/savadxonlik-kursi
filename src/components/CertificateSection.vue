<template>
  <div class="mt-12 relative overflow-hidden animate-fadeIn">
    <div class="glass rounded-3xl p-16 text-center hover-lift shadow-2xl border-4 border-yellow-400">
      <!-- Background decorations -->
      <div class="absolute inset-0 bg-gradient-to-r from-yellow-400 via-orange-400 to-amber-400 opacity-10 animate-pulse"></div>
      <div class="absolute top-10 left-10 w-20 h-20 bg-yellow-400 opacity-20 rounded-full animate-float"></div>
      <div class="absolute bottom-10 right-10 w-32 h-32 bg-orange-400 opacity-20 rounded-full animate-float" style="animation-delay: 1s;"></div>
      <div class="absolute top-1/2 right-20 w-16 h-16 bg-amber-400 opacity-20 rounded-full animate-float" style="animation-delay: 2s;"></div>
      
      <div class="relative">
        <!-- Trophy Animation -->
        <div class="inline-block mb-8 relative">
          <div class="absolute inset-0 bg-yellow-500 rounded-full blur-2xl opacity-50 animate-pulse"></div>
          <div class="relative inline-block animate-bounce-slow">
            <div class="w-40 h-40 bg-gradient-to-br from-yellow-400 via-orange-400 to-amber-500 rounded-full flex items-center justify-center shadow-2xl">
              <svg class="w-24 h-24 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
              </svg>
            </div>
            
            <!-- Sparkles -->
            <div class="absolute -top-2 -left-2 text-4xl animate-pulse">✨</div>
            <div class="absolute -top-2 -right-2 text-4xl animate-pulse" style="animation-delay: 0.5s;">✨</div>
            <div class="absolute -bottom-2 left-1/2 transform -translate-x-1/2 text-4xl animate-pulse" style="animation-delay: 1s;">⭐</div>
          </div>
        </div>
        
        <!-- Congratulations Text -->
        <h2 class="text-6xl font-black mb-6 leading-tight">
          <span class="bg-gradient-to-r from-yellow-600 via-orange-600 to-amber-600 bg-clip-text text-transparent drop-shadow-lg">
            🎉 Tabriklaymiz, {{ userName }}! 🎉
          </span>
        </h2>
        
        <!-- Achievement Messages -->
        <div class="max-w-3xl mx-auto mb-8 space-y-4">
          <p class="text-3xl text-gray-800 font-black">
            Siz barcha darslarni muvaffaqiyatli yakunladingiz!
          </p>
          <p class="text-2xl text-gray-700 font-bold">
            Endi siz Kompyuter Savodxon bo'lishga tayyor! 🚀
          </p>
        </div>
        
        <!-- Stats -->
        <div class="grid grid-cols-3 gap-6 max-w-2xl mx-auto mb-10">
          <div class="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg">
            <p class="text-4xl font-black text-purple-600 mb-2">100%</p>
            <p class="text-sm font-bold text-gray-700 uppercase">Tugallandi</p>
          </div>
          <div class="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg">
            <p class="text-4xl font-black text-green-600 mb-2">15+</p>
            <p class="text-sm font-bold text-gray-700 uppercase">Darslar</p>
          </div>
          <div class="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg">
            <p class="text-4xl font-black text-blue-600 mb-2">A+</p>
            <p class="text-sm font-bold text-gray-700 uppercase">Daraja</p>
          </div>
        </div>
        
        <!-- Download Button -->
        <button 
          @click="$emit('download')" 
          class="inline-flex items-center gap-3 px-12 py-6 bg-gradient-to-r from-yellow-500 via-orange-500 to-amber-500 text-white rounded-2xl font-black text-2xl hover:shadow-2xl transform hover:scale-110 transition-all duration-300 relative overflow-hidden group"
        >
          <span class="relative z-10 flex items-center gap-3">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"></path>
            </svg>
            Sertifikatni Yuklab Olish
          </span>
          <div class="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
        </button>
        
        <!-- Additional Info -->
        <p class="mt-8 text-gray-600 font-semibold text-lg">
          🏆 Sertifikat sizning email manzilingizga yuboriladi
        </p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CertificateSection',
  props: {
    userName: {
      type: String,
      required: true
    }
  }
};
</script>

<style scoped>
.glass {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.hover-lift {
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.hover-lift:hover {
  transform: translateY(-10px);
  box-shadow: 0 30px 60px -12px rgba(234, 179, 8, 0.3);
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

@keyframes bounce-slow {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.8s ease-out;
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

.animate-bounce-slow {
  animation: bounce-slow 2s ease-in-out infinite;
}
</style>