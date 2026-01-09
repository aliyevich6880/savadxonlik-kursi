<template>
  <div class="grid lg:grid-cols-2 gap-8">
    <div 
      v-for="(module, index) in modules" 
      :key="module.id" 
      class="glass rounded-3xl overflow-hidden hover-lift animate-fadeIn shadow-2xl transform transition-all duration-300" 
      :style="{animationDelay: (0.4 + index * 0.1) + 's'}"
    >
      <!-- Module Header -->
      <div :class="['p-8 bg-gradient-to-br relative overflow-hidden', module.gradient]">
        <div class="absolute top-0 right-0 w-40 h-40 bg-white opacity-10 rounded-full -mr-20 -mt-20 animate-pulse"></div>
        <div class="absolute bottom-0 left-0 w-32 h-32 bg-white opacity-10 rounded-full -ml-16 -mb-16 animate-pulse" style="animation-delay: 1s;"></div>
        
        <div class="relative flex items-center justify-between flex-wrap gap-4">
          <div class="flex items-center gap-4">
            <div class="bg-white/20 backdrop-blur-sm p-5 rounded-2xl shadow-2xl transform hover:rotate-12 hover:scale-110 transition-all duration-300">
              <svg class="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" v-if="index === 0"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" v-else></path>
              </svg>
            </div>
            
            <div>
              <h2 class="text-3xl font-black text-white mb-2 drop-shadow-lg">{{ module.title }}</h2>
              <p class="text-white/90 font-bold text-lg flex items-center gap-2">
                📚 <span>{{ module.lessons.length }} ta dars</span>
              </p>
            </div>
          </div>
          
          <!-- Progress Badge -->
          <div class="bg-white/30 backdrop-blur-md px-6 py-4 rounded-2xl shadow-xl border-2 border-white/40">
            <p class="text-sm text-white/90 font-bold uppercase tracking-wider mb-1">Progress</p>
            <p class="text-4xl font-black text-white drop-shadow-lg">
              {{ getModuleProgress(module) }}<span class="text-2xl">/{{ module.lessons.length }}</span>
            </p>
            <div class="mt-2 h-2 bg-white/30 rounded-full overflow-hidden">
              <div 
                class="h-full bg-white rounded-full transition-all duration-500"
                :style="{width: (getModuleProgress(module) / module.lessons.length * 100) + '%'}"
              ></div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Lessons List -->
      <div class="p-6 bg-gradient-to-b from-white to-gray-50">
        <div class="space-y-3">
          <div 
            v-for="lesson in module.lessons" 
            :key="lesson.id"
            @click="handleLessonClick(lesson)"
            :class="[
              'group relative flex items-center justify-between p-6 rounded-2xl border-2 transition-all duration-300 cursor-pointer overflow-hidden',
              getLessonClass(lesson)
            ]"
          >
            <!-- Background hover effect -->
            <div class="absolute inset-0 bg-gradient-to-r from-purple-600/5 to-pink-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <!-- Content -->
            <div class="relative flex items-center gap-4 flex-1">
              <!-- Icon -->
              <div class="flex-shrink-0">
                <div v-if="isLessonCompleted(lesson.id)" class="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                  <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <div v-else class="w-14 h-14 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:from-purple-200 group-hover:to-pink-200 transition-all">
                  <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
              </div>
              
              <!-- Text -->
              <div class="flex-1 min-w-0">
                <p :class="[
                  'font-black text-lg mb-2 truncate',
                  isLessonCompleted(lesson.id) ? 'text-green-700' : 'text-gray-900'
                ]">
                  {{ lesson.title }}
                </p>
                <div class="flex items-center gap-4 text-sm flex-wrap">
                  <span class="text-gray-600 font-bold flex items-center gap-1">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    {{ lesson.duration }}
                  </span>
                  <span v-if="isLessonCompleted(lesson.id)" class="px-4 py-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full font-black text-xs shadow-md flex items-center gap-1">
                    <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                    </svg>
                    Tugallandi
                  </span>
                  <span v-else class="px-4 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-purple-700 rounded-full font-black text-xs">
                    Yangi
                  </span>
                </div>
              </div>
            </div>
            
            <!-- Button -->
            <button 
              v-if="!isLessonCompleted(lesson.id)" 
              class="relative px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 text-white rounded-xl font-black text-sm hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              Boshlash
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ModulesGrid',
  props: {
    modules: {
      type: Array,
      required: true
    },
    completedLessons: {
      type: Object,
      required: true
    }
  },
  methods: {
    getModuleProgress(module) {
      return module.lessons.filter(l => this.completedLessons[l.id]).length;
    },
    isLessonCompleted(lessonId) {
      return this.completedLessons[lessonId] === true;
    },
    getLessonClass(lesson) {
      if (this.isLessonCompleted(lesson.id)) {
        return 'border-green-500 bg-gradient-to-r from-green-50 to-emerald-50 shadow-lg';
      }
      return 'border-gray-200 hover:border-purple-400 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 hover:shadow-xl';
    },
    handleLessonClick(lesson) {
      if (!this.isLessonCompleted(lesson.id)) {
        this.$emit('openLesson', lesson);
      }
    }
  }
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
  transform: translateY(-8px);
  box-shadow: 0 30px 60px -12px rgba(50, 50, 93, 0.25), 0 18px 36px -18px rgba(0, 0, 0, 0.3);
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

.animate-fadeIn {
  animation: fadeIn 0.6s ease-out;
}
</style>