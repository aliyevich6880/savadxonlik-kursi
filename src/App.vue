<template>
  <div id="app" class="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
    <!-- Animated Background -->
    <div class="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div class="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
      <div class="absolute top-40 right-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style="animation-delay: 1s;"></div>
      <div class="absolute -bottom-32 left-1/2 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style="animation-delay: 2s;"></div>
    </div>

    <!-- Welcome Modal -->
    <WelcomeModal 
      v-if="!userNameSet" 
      @start="handleStart"
    />

    <!-- Main App -->
    <div v-if="userNameSet" class="relative z-10">
      <HeaderComponent 
        :userName="userName"
        :userProgress="userProgress"
        :completedCount="completedCount"
        :totalLessons="totalLessons"
      />

      <main class="max-w-7xl mx-auto px-4 py-8">
        <StatsCards 
          :totalLessons="totalLessons"
          :completedCount="completedCount"
        />

        <ProgressBar 
          :userProgress="userProgress"
          :completedCount="completedCount"
          :totalLessons="totalLessons"
        />

        <ModulesGrid 
          :modules="modules"
          :completedLessons="completedLessons"
          @openLesson="openLesson"
        />

        <CertificateSection 
          v-if="userProgress === 100"
          :userName="userName"
          @download="downloadCertificate"
        />

        <InfoFooter />
      </main>
    </div>

    <!-- Lesson Modal -->
    <LessonModal 
      v-if="activeLesson"
      :lesson="activeLesson"
      @close="closeLesson"
      @complete="completeLesson"
    />
  </div>
</template>

<script>
import WelcomeModal from './components/WelcomeModal.vue';
import HeaderComponent from './components/HeaderComponent.vue';
import StatsCards from './components/StatsCards.vue';
import ProgressBar from './components/ProgressBar.vue';
import ModulesGrid from './components/ModulsGrid.vue';
import CertificateSection from './components/CertificateSection.vue';
import InfoFooter from './components/InfoFooter.vue';
import LessonModal from './components/LessonModal.vue';
import { modulesData } from './data/Modul.js';

export default {
  name: 'App',
  components: {
    WelcomeModal,
    HeaderComponent,
    StatsCards,
    ProgressBar,
    ModulesGrid,
    CertificateSection,
    InfoFooter,
    LessonModal
  },
  data() {
    return {
      userName: '',
      userNameSet: false,
      activeLesson: null,
      completedLessons: {},
      modules: modulesData
    };
  },
  computed: {
    totalLessons() {
      return this.modules.reduce((total, module) => total + module.lessons.length, 0);
    },
    completedCount() {
      return Object.keys(this.completedLessons).length;
    },
    userProgress() {
      return Math.round((this.completedCount / this.totalLessons) * 100);
    }
  },
  methods: {
    handleStart(name) {
      this.userName = name;
      this.userNameSet = true;
      localStorage.setItem('userName', name);
    },
    openLesson(lesson) {
      this.activeLesson = lesson;
    },
    closeLesson() {
      this.activeLesson = null;
    },
    completeLesson(lessonId) {
      this.completedLessons[lessonId] = true;
      localStorage.setItem('completedLessons', JSON.stringify(this.completedLessons));
      this.closeLesson();
    },
    downloadCertificate() {
      alert(`🎉 Tabriklaymiz ${this.userName}! Sertifikat yuklab olinmoqda...`);
    }
  },
  mounted() {
    const savedName = localStorage.getItem('userName');
    const savedCompleted = localStorage.getItem('completedLessons');
    
    if (savedName) {
      this.userName = savedName;
      this.userNameSet = true;
    }
    
    if (savedCompleted) {
      this.completedLessons = JSON.parse(savedCompleted);
    }
  }
};
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#app {
  font-family: 'Inter', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

@keyframes gradient {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideIn {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.animate-gradient {
  background-size: 200% 200%;
  animation: gradient 3s ease infinite;
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

.animate-fadeIn {
  animation: fadeIn 0.5s ease-out;
}

.animate-slideIn {
  animation: slideIn 0.4s ease-out;
}

.animate-pulse-custom {
  animation: pulse 2s ease-in-out infinite;
}

.glass {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.hover-lift {
  transition: all 0.3s ease;
}

.hover-lift:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}
</style>