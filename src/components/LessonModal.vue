<template>
  <div class="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-fadeIn" @click.self="$emit('close')">
    <div class="glass rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-hidden animate-slideUp shadow-2xl border border-white/20">
      <!-- Header -->
      <div class="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 p-10 relative overflow-hidden">
        <div class="absolute top-0 right-0 w-80 h-80 bg-white opacity-10 rounded-full -mr-40 -mt-40 animate-pulse"></div>
        <div class="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full -ml-32 -mb-32 animate-pulse" style="animation-delay: 1s;"></div>
        
        <div class="relative flex items-center justify-between">
          <div class="flex-1 pr-4">
            <div class="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white font-bold text-sm mb-4">
              📚 Dars #{{ lesson.id }}
            </div>
            <h2 class="text-4xl font-black text-white mb-3 drop-shadow-lg leading-tight">{{ lesson.title }}</h2>
            <div class="flex items-center gap-4 flex-wrap">
              <p class="text-white/90 text-lg font-bold flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                {{ lesson.duration }}
              </p>
            </div>
          </div>
          
          <button 
            @click="$emit('close')" 
            class="bg-white/20 backdrop-blur-sm hover:bg-white/30 p-4 rounded-2xl transition-all transform hover:scale-110 hover:rotate-90 duration-300"
          >
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
      </div>
      
      <!-- Content -->
      <div class="p-10 max-h-[calc(92vh-180px)] overflow-y-auto custom-scrollbar">
        <!-- Description -->
        <div class="mb-8">
          <div class="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border-l-4 border-purple-500">
            <p class="text-xl text-gray-700 leading-relaxed font-medium">{{ lesson.description }}</p>
          </div>
        </div>
        
        <!-- Content -->
        <div v-if="lesson.content" class="mb-8">
          <div class="bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 rounded-3xl p-8 shadow-lg border border-purple-100" 
               v-html="lesson.content">
          </div>
        </div>

        <!-- Quiz Section -->
        <div v-if="lesson.quiz && !quizCompleted" class="bg-white rounded-3xl border-2 border-indigo-200 p-8 shadow-xl">
          <div class="flex items-center gap-3 mb-8">
            <div class="bg-gradient-to-br from-yellow-400 to-orange-500 p-3 rounded-xl">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
              </svg>
            </div>
            <div>
              <h3 class="text-3xl font-black text-gray-900">Test Savollari</h3>
              <p class="text-gray-600 font-semibold">Bilimingizni tekshiring! 🎯</p>
            </div>
          </div>

          <div v-for="(question, qIndex) in lesson.quiz" :key="qIndex" class="mb-10 last:mb-0">
            <div class="flex items-start gap-3 mb-5">
              <div class="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg">
                {{ qIndex + 1 }}
              </div>
              <p class="text-xl font-bold text-gray-900 leading-relaxed flex-1">{{ question.question }}</p>
            </div>
            
            <div class="space-y-3 ml-13">
              <div 
                v-for="(option, oIndex) in question.options" 
                :key="oIndex"
                @click="selectAnswer(qIndex, oIndex)"
                :class="['group p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 font-semibold text-lg', getOptionClass(qIndex, oIndex, question.correct)]"
              >
                <div class="flex items-center gap-3">
                  <div :class="[
                    'w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all',
                    answers[qIndex] === oIndex ? 'border-purple-600 bg-purple-600' : 'border-gray-300 group-hover:border-purple-400'
                  ]">
                    <svg v-if="answers[qIndex] === oIndex" class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                    </svg>
                  </div>
                  <span>{{ option }}</span>
                </div>
              </div>
            </div>
          </div>
          
          <button 
            @click="checkQuiz"
            :disabled="Object.keys(answers).length !== lesson.quiz.length"
            class="w-full mt-8 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white py-6 rounded-2xl font-black text-xl hover:shadow-2xl transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            Javoblarni Tekshirish
          </button>
        </div>

        <!-- Quiz Results -->
        <div v-if="quizCompleted" class="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 rounded-3xl border-2 border-green-300 p-10 shadow-2xl">
          <div class="text-center">
            <div class="inline-block mb-6 relative">
              <div class="absolute inset-0 bg-green-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
              <div class="relative w-32 h-32 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-2xl animate-bounce">
                <svg class="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
            </div>
            
            <h3 class="text-5xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">
              Ajoyib! 🎉
            </h3>
            <p class="text-3xl text-green-700 font-black mb-3">
              Sizning natijangiz: <span class="text-green-600">{{ quizScore }}</span>/<span class="text-gray-600">{{ lesson.quiz.length }}</span>
            </p>
            <p class="text-xl text-gray-700 font-semibold mb-8">Barcha savollarni to'g'ri javob berdingiz! 🎊</p>
            
            <div class="flex gap-4 justify-center">
              <button 
                @click="handleComplete"
                class="px-10 py-5 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-2xl font-black text-xl hover:shadow-2xl transform hover:scale-105 transition-all flex items-center gap-3"
              >
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                Darsni Tugatish
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Footer -->
      <div v-if="!quizCompleted" class="p-6 bg-gray-50 border-t-2 border-gray-200 flex gap-4">
        <button 
          @click="$emit('close')" 
          class="flex-1 px-8 py-4 bg-white border-2 border-gray-300 text-gray-700 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all"
        >
          Yopish
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LessonModal',
  props: {
    lesson: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      answers: {},
      quizCompleted: false,
      quizScore: 0,
      showResults: false
    };
  },
  methods: {
    selectAnswer(questionIndex, optionIndex) {
      if (!this.showResults) {
        this.answers = { ...this.answers, [questionIndex]: optionIndex };
      }
    },
    checkQuiz() {
      this.showResults = true;
      let score = 0;
      this.lesson.quiz.forEach((question, index) => {
        if (this.answers[index] === question.correct) {
          score++;
        }
      });
      this.quizScore = score;
      if (score === this.lesson.quiz.length) {
        this.quizCompleted = true;
      }
    },
    getOptionClass(qIndex, oIndex, correctIndex) {
      if (!this.showResults) {
        return this.answers[qIndex] === oIndex 
          ? 'border-purple-500 bg-gradient-to-r from-purple-50 to-pink-50 shadow-lg transform scale-105' 
          : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50 hover:shadow-md';
      }
      if (oIndex === correctIndex) {
        return 'border-green-500 bg-gradient-to-r from-green-50 to-emerald-50 shadow-lg';
      }
      if (this.answers[qIndex] === oIndex && oIndex !== correctIndex) {
        return 'border-red-500 bg-gradient-to-r from-red-50 to-pink-50';
      }
      return 'border-gray-200 opacity-50';
    },
    handleComplete() {
      this.$emit('complete', this.lesson.id);
    }
  },
  mounted() {
    this.handleKeydown = (e) => {
      if (e.key === 'Escape') {
        this.$emit('close');
      }
    };
    window.addEventListener('keydown', this.handleKeydown);
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.handleKeydown);
  }
};
</script>

<style scoped>
.glass {
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(20px);
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(50px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.3s ease-out;
}

.animate-slideUp {
  animation: slideUp 0.4s ease-out;
}

.custom-scrollbar::-webkit-scrollbar {
  width: 8px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, #9333ea, #ec4899);
  border-radius: 10px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(180deg, #7e22ce, #db2777);
}
</style>