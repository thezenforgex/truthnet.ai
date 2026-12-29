
<script setup>
import { ref, onMounted } from 'vue'
import {
  ShieldCheck, LayoutDashboard, Search, Network,
  FileSearch, History, Settings, Bell, ArrowUpRight,
  ArrowRight, Link2, ImagePlus, Sparkles, Activity,
  ShieldAlert, CheckCircle2, Clock3, Menu
} from 'lucide-vue-next'

import { checkBackend } from './services/api'

const activePage = ref('Overview')
const claim = ref('')
const backendOnline = ref(false)
const analyzing = ref(false)
const notification = ref('')

const navigation = [
  { name: 'Overview', icon: LayoutDashboard },
  { name: 'Investigations', icon: Search },
  { name: 'Evidence Sources', icon: FileSearch },
  { name: 'Knowledge Graph', icon: Network },
  { name: 'History', icon: History },
]

onMounted(async () => {
  try {
    const result = await checkBackend()
    backendOnline.value = result.status === 'healthy'
  } catch {
    backendOnline.value = false
  }
})

function analyzeClaim() {
  if (!claim.value.trim()) {
    notification.value = 'Please enter a claim first.'
    return
  }

  notification.value =
    'Claim submission UI is ready. Analysis engine is coming in Day 2.'

  setTimeout(() => {
    notification.value = ''
  }, 4000)
}

function selectPage(name) {
  activePage.value = name
}
</script>

<template>
  <div class="app-shell">

    <!-- SIDEBAR -->
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-icon">
          <ShieldCheck :size="23" />
        </div>
        <div>
          <h2>TRUTHNET<span> AI</span></h2>
          <p>INTELLIGENCE PLATFORM</p>
        </div>
      </div>

      <div class="nav-label">WORKSPACE</div>

      <nav class="navigation">
        <button
          v-for="item in navigation"
          :key="item.name"
          @click="selectPage(item.name)"
          :class="{ active: activePage === item.name }"
          class="nav-item"
        >
          <component :is="item.icon" :size="18" />
          <span>{{ item.name }}</span>
          <ArrowRight
            v-if="activePage === item.name"
            :size="15"
            class="nav-arrow"
          />
        </button>
      </nav>

      <div class="nav-label system-label">SYSTEM</div>

      <button
        class="nav-item"
        @click="selectPage('Settings')"
        :class="{ active: activePage === 'Settings' }"
      >
        <Settings :size="18" />
        <span>Settings</span>
      </button>

      <div class="sidebar-bottom">
        <div class="system-card">
          <div class="system-heading">
            <Activity :size="16" />
            System Status
          </div>
          <div class="status-line">
            <span :class="backendOnline ? 'status-dot online' : 'status-dot offline'"></span>
            {{ backendOnline ? 'Backend connected' : 'Backend offline' }}
          </div>
          <p>TRUTHNET Core API</p>
        </div>

        <div class="profile">
          <div class="avatar">TN</div>
          <div>
            <strong>Investigator</strong>
            <p>Research workspace</p>
          </div>
        </div>
      </div>
    </aside>

    <!-- MAIN CONTENT -->
    <main class="main-content">

      <header class="topbar">
        <div class="breadcrumb">
          <span>Workspace</span>
          <span>/</span>
          <strong>{{ activePage }}</strong>
        </div>

        <div class="top-actions">
          <span class="environment-tag">DEVELOPMENT</span>
          <button class="icon-button" aria-label="Notifications">
            <Bell :size="19" />
          </button>
          <div class="top-avatar">TN</div>
        </div>
      </header>

      <div class="dashboard-content">

        <section class="welcome-section">
          <div>
            <div class="eyebrow">
              <span class="live-dot"></span>
              INTELLIGENCE WORKSPACE
            </div>
            <h1>Information deserves <span>verification.</span></h1>
            <p>
              Investigate claims, explore evidence and understand
              the information behind the headlines.
            </p>
          </div>

          <div class="date-display">
            <Activity :size="16" />
            Intelligence monitoring
          </div>
        </section>

        <!-- CLAIM ANALYSIS -->
        <section class="analysis-panel">
          <div class="panel-heading">
            <div>
              <div class="section-kicker">START AN INVESTIGATION</div>
              <h2>Verify a claim</h2>
              <p>Submit information you want to investigate.</p>
            </div>

            <div class="ai-icon">
              <Sparkles :size="22" />
            </div>
          </div>

          <textarea
            ref="claimInput"
            v-model="claim"
            placeholder="Paste a news headline, viral message or factual claim here..."
            maxlength="5000"
          ></textarea>

          <div class="input-footer">
            <div class="input-tools">
              <span><FileSearch :size="15" /> Text analysis</span>
              <span><Link2 :size="15" /> URL verification</span>
              <span><ImagePlus :size="15" /> Image analysis</span>
            </div>

            <span class="character-count">{{ claim.length }}/5000</span>
          </div>

          <div class="analysis-bottom">
            <p>
              <ShieldCheck :size="15" />
              Evidence-based verification
            </p>

            <button
              class="analyze-button"
              @click="analyzeClaim"
              :disabled="analyzing"
            >
              <Sparkles :size="16" />
              Analyze claim
              <ArrowUpRight :size="16" />
            </button>
          </div>

          <div v-if="notification" class="notification">
            {{ notification }}
          </div>
        </section>

        <!-- STATISTICS -->
        <section class="stats-section">
          <div class="section-title">
            <div>
              <h2>Investigation overview</h2>
              <p>Your platform activity at a glance.</p>
            </div>
            <span class="period-tag">ALL TIME</span>
          </div>

          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-top">
                <span>Total investigations</span>
                <div class="stat-icon blue">
                  <Search :size="18" />
                </div>
              </div>
              <h3>0</h3>
              <p>Awaiting first investigation</p>
            </div>

            <div class="stat-card">
              <div class="stat-top">
                <span>Supported claims</span>
                <div class="stat-icon green">
                  <CheckCircle2 :size="18" />
                </div>
              </div>
              <h3>0</h3>
              <p>Evidence-supported claims</p>
            </div>

            <div class="stat-card">
              <div class="stat-top">
                <span>Unverified claims</span>
                <div class="stat-icon orange">
                  <Clock3 :size="18" />
                </div>
              </div>
              <h3>0</h3>
              <p>Requiring further evidence</p>
            </div>

            <div class="stat-card">
              <div class="stat-top">
                <span>Flagged for review</span>
                <div class="stat-icon red">
                  <ShieldAlert :size="18" />
                </div>
              </div>
              <h3>0</h3>
              <p>Potentially misleading claims</p>
            </div>
          </div>
        </section>

        <!-- RECENT ACTIVITY -->
        <section class="recent-section">
          <div class="section-title">
            <div>
              <h2>Recent investigations</h2>
              <p>Keep track of your verification activity.</p>
            </div>
            <button class="text-button" @click="selectPage('History')">
              View history <ArrowRight :size="15" />
            </button>
          </div>

          <div class="empty-state">
            <div class="empty-icon">
              <FileSearch :size="27" />
            </div>
            <h3>No investigations yet</h3>
            <p>
              Your investigation history will appear here
              once you start verifying claims.
            </p>
            <button @click="$refs.claimInput?.focus()">
              Start your first investigation
            </button>
          </div>
        </section>

        <footer class="footer">
          <span>TRUTHNET AI © 2026</span>
          <span>Explainable Information Intelligence</span>
          <span class="footer-status">
            <span class="status-dot online"></span>
            Development environment
          </span>
        </footer>

      </div>
    </main>
  </div>
</template>
