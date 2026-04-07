<script setup>
import { computed, onMounted, ref } from 'vue'

const page = ref(null)
const loading = ref(true)
const error = ref('')

const leftProjects = computed(() =>
  (page.value?.projects || []).filter((_, index) => index % 2 === 0),
)

const rightProjects = computed(() =>
  (page.value?.projects || []).filter((_, index) => index % 2 === 1),
)

async function loadProfile() {
  loading.value = true
  error.value = ''

  try {
    const response = await fetch('/api/profile')

    if (!response.ok) {
      throw new Error('Failed to load profile data.')
    }

    page.value = await response.json()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Unknown error.'
  } finally {
    loading.value = false
  }
}

onMounted(loadProfile)
</script>

<template>
  <main class="page-shell">
    <section v-if="loading" class="state-card">
      <p class="state-title">页面加载中</p>
      <p class="state-copy">正在读取本地 Node.js 服务提供的个人详情数据...</p>
    </section>

    <section v-else-if="error" class="state-card">
      <p class="state-title">页面加载失败</p>
      <p class="state-copy">{{ error }}</p>
      <button class="retry-button" type="button" @click="loadProfile">重新加载</button>
    </section>

    <template v-else-if="page">
      <section class="hero-section">
        <div class="hero-orb hero-orb-left" />
        <div class="hero-orb hero-orb-right" />
        <div class="hero-orb hero-orb-bottom" />
        <div class="hero-highlight" />

        <div class="hero-glass">
          <div class="hero-profile">
            <img class="avatar" :src="page.hero.avatar" :alt="page.hero.name" />
            <span class="status-chip">{{ page.hero.status }}</span>
          </div>

          <div class="hero-content">
            <header class="hero-header">
              <h1>{{ page.hero.name }}</h1>
              <p class="hero-subtitle">{{ page.hero.title }}</p>

              <div class="tag-row">
                <span v-for="tag in page.hero.tags" :key="tag" class="tag-pill">
                  {{ tag }}
                </span>
              </div>
            </header>

            <p class="hero-description">{{ page.hero.description }}</p>

            <div class="meta-row">
              <span v-for="item in page.hero.meta" :key="item" class="meta-pill">
                {{ item }}
              </span>
            </div>

            <div class="action-row">
              <a
                v-for="action in page.hero.actions"
                :key="action.label"
                class="hero-action"
                :class="{ 'hero-action-primary': action.primary }"
                :href="action.href"
                target="_blank"
                rel="noreferrer"
              >
                {{ action.label }}
              </a>
            </div>

            <div class="stats-row">
              <article v-for="stat in page.hero.stats" :key="stat.label" class="stat-card">
                <strong>{{ stat.value }}</strong>
                <span>{{ stat.label }}</span>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section class="projects-section">
        <header class="section-header">
          <h2>项目经历</h2>
          <p>以分布式卡片视图展示代表项目，涵盖产品策略、界面设计与落地实现。</p>
        </header>

        <div class="project-grid">
          <div class="project-column">
            <article
              v-for="project in leftProjects"
              :key="project.title"
              class="project-card"
              :class="`project-card-${project.accent}`"
            >
              <img class="project-image" :src="project.image" :alt="project.title" />
              <h3>{{ project.title }}</h3>
              <p>{{ project.description }}</p>
            </article>
          </div>

          <div class="project-column">
            <article
              v-for="project in rightProjects"
              :key="project.title"
              class="project-card"
              :class="`project-card-${project.accent}`"
            >
              <img class="project-image" :src="project.image" :alt="project.title" />
              <h3>{{ project.title }}</h3>
              <p>{{ project.description }}</p>
            </article>
          </div>
        </div>
      </section>

      <section class="contact-section">
        <h2>{{ page.contacts.title }}</h2>
        <ul class="contact-list">
          <li v-for="item in page.contacts.items" :key="item">
            {{ item }}
          </li>
        </ul>
      </section>
    </template>
  </main>
</template>
