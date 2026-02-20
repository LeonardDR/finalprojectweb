<template>
  <div class="skills-gallery">
    <div class="skills-container">
      <div class="skill-category">
        <h3>Frontend Development</h3>
        <div class="skills-grid">
          <div 
            v-for="skill in frontendSkills" 
            :key="skill" 
            class="skill-badge frontend"
            @mouseover="hoveredSkill = skill"
            @mouseleave="hoveredSkill = null"
          >
            {{ skill }}
            <span v-if="hoveredSkill === skill" class="skill-icon">✓</span>
          </div>
        </div>
      </div>

      <div class="skill-category">
        <h3>Backend Development</h3>
        <div class="skills-grid">
          <div 
            v-for="skill in backendSkills" 
            :key="skill" 
            class="skill-badge backend"
            @mouseover="hoveredSkill = skill"
            @mouseleave="hoveredSkill = null"
          >
            {{ skill }}
            <span v-if="hoveredSkill === skill" class="skill-icon">✓</span>
          </div>
        </div>
      </div>

      <div class="skill-category">
        <h3>Tools & Platforms</h3>
        <div class="skills-grid">
          <div 
            v-for="tool in tools" 
            :key="tool" 
            class="skill-badge tools"
            @mouseover="hoveredSkill = tool"
            @mouseleave="hoveredSkill = null"
          >
            {{ tool }}
            <span v-if="hoveredSkill === tool" class="skill-icon">✓</span>
          </div>
        </div>
      </div>
    </div>

    <div class="stats">
      <div class="stat">
        <span class="stat-number">{{ totalSkills }}</span>
        <span class="stat-label">Total Skills</span>
      </div>
      <div class="stat">
        <span class="stat-number">{{ frontendSkills.length }}</span>
        <span class="stat-label">Frontend</span>
      </div>
      <div class="stat">
        <span class="stat-number">{{ backendSkills.length }}</span>
        <span class="stat-label">Backend</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const hoveredSkill = ref(null)

const frontendSkills = [
  'React',
  'Vue.js',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'HTML/CSS',
  'JavaScript',
  'Shadcn/UI'
]

const backendSkills = [
  'Node.js',
  'Nest.js',
  'Flask',
  'REST API',
  'PostgreSQL',
  'Supabase',
  'Python',
  'GraphQL'
]

const tools = [
  'Git',
  'GitHub',
  'Vercel',
  'Docker',
  'VS Code',
  'Figma',
  'Linux',
  'npm/pnpm'
]

const totalSkills = computed(() => 
  frontendSkills.length + backendSkills.length + tools.length
)
</script>

<style scoped>
.skills-gallery {
  background: linear-gradient(135deg, var(--bg-dark) 0%, var(--bg-darker) 100%);
  border-radius: 12px;
  padding: 2rem;
  color: var(--text-light);
}

.skills-container {
  display: grid;
  gap: 2rem;
  margin-bottom: 2rem;
}

.skill-category h3 {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: var(--accent);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 1rem;
}

.skill-badge {
  padding: 0.75rem 1rem;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  border: 2px solid transparent;
}

.skill-badge.frontend {
  background: rgba(0, 212, 255, 0.15);
  color: var(--accent);
  border-color: var(--accent);
}

.skill-badge.backend {
  background: rgba(255, 150, 0, 0.15);
  color: var(--orange);
  border-color: var(--orange);
}

.skill-badge.tools {
  background: rgba(40, 167, 69, 0.15);
  color: var(--green);
  border-color: var(--green);
}

.skill-badge:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 212, 255, 0.2);
}

.skill-icon {
  margin-left: 0.5rem;
  font-size: 1.2rem;
  animation: slideIn 0.2s ease;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-10px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1.5rem;
  border-top: 2px solid rgba(0, 212, 255, 0.2);
  padding-top: 2rem;
}

.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: bold;
  color: var(--accent);
}

.stat-label {
  font-size: 0.875rem;
  color: var(--text-muted);
  margin-top: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
</style>
