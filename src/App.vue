<template>
  <div class="site-shell has-text-white">
    <header class="site-header" aria-labelledby="profile-title">
      <div class="container">
        <nav class="site-nav mb-4" aria-label="Student profile links">
          <div>
            <a class="icon-link home-link" href="/" aria-label="Home" title="cd ~">
              <font-awesome-icon :icon="faTerminal" />
            </a>
          </div>
          <div class="profile-links">
            <a class="icon-link" :href="site.github" aria-label="GitHub profile">
              <font-awesome-icon :icon="faGithub" />
            </a>
            <a class="icon-link" :href="site.linkedin" aria-label="LinkedIn profile">
              <font-awesome-icon :icon="faLinkedin" />
            </a>
          </div>
        </nav>

        <div class="profile-row">
          <div class="profile-avatar">
            <img
              v-if="site.avatar"
              class="avatar"
              :src="site.avatar"
              :alt="`${site.name} avatar`"
            />
            <div v-else class="avatar avatar-fallback" aria-label="Student initials">
              {{ initials }}
            </div>
          </div>
          <div class="profile-heading">
            <h1 id="profile-title" class="title is-2 mb-2">{{ site.name }}</h1>
            <p class="subtitle is-5 profile-meta">{{ site.role }} · {{ site.location }}</p>
          </div>
        </div>
      </div>
    </header>

    <main class="section">
      <div class="container">
        <template v-if="view === 'home'">
          <section class="box site-box" aria-labelledby="bio-title">
            <h2 class="title is-4" id="bio-title">Biography</h2>
            <p>{{ site.bio }}</p>
          </section>

          <section aria-labelledby="posts-title">
            <h2 class="title is-4" id="posts-title">Posts</h2>
            <div class="columns is-multiline">
              <article v-for="entry in posts" :key="entry.slug" class="column is-half">
                <a class="box site-box post-card" :href="entry.url">
                  <span class="tag status-tag">status: {{ entry.status }}</span>
                  <h2 class="title is-4">{{ entry.title }}</h2>
                  <p>{{ entry.summary }}</p>
                </a>
              </article>
            </div>
          </section>
        </template>

        <template v-else-if="post">
          <article class="box site-box post-page">
            <h1 class="title is-2">{{ post.title }}</h1>
            <div class="post-meta">
              <span class="tag status-tag">status: {{ post.status }}</span>
              <span>{{ post.date }}</span>
            </div>
            <p class="summary">{{ post.summary }}</p>
            <div class="content markdown-body" v-html="post.html"></div>
          </article>
        </template>
      </div>
    </main>

    <footer class="footer site-footer">
      <div class="content has-text-centered">
        <p>
          © {{ currentYear }} {{ site.name }} :: Made with
          <span class="codex-logo" aria-label="Codex">Codex</span> in 🇧🇴
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons'
import { faTerminal } from '@fortawesome/free-solid-svg-icons'
import { computed } from 'vue'
import type { Post, SiteConfig } from './content'

const props = withDefaults(
  defineProps<{
    view?: 'home' | 'post'
    site?: SiteConfig
    posts?: Post[]
    post?: Post
  }>(),
  {
    view: 'home',
    site: () => ({
      name: 'Bertram Gilfoyle',
      role: 'Systems Architect',
      location: 'Pied Piper Hacker Hostel',
      bio: 'I am learning to summon pipelines, tame containers, and keep cron jobs from developing opinions in production.',
      avatar: '/assets/martin-starr-2016.jpg',
      github: 'https://github.com/bertram-gilfoyle',
      linkedin: 'https://www.linkedin.com/in/bertram-gilfoyle',
    }),
    posts: () => [],
    post: undefined,
  },
)

const currentYear = new Date().getFullYear()

const initials = computed(() =>
  props.site.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join(''),
)
</script>
