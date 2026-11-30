<script setup>
/**
 * Generated thumbnail used when a project has no screenshot yet:
 * a stylised browser window whose layout hints at the project category.
 */
defineProps({
  category: { type: String, default: '' },
  title: { type: String, default: '' },
})
</script>

<template>
  <div class="relative h-full w-full overflow-hidden bg-gradient-to-br from-bg-alt via-bg to-accent-soft p-6" aria-hidden="true">
    <div class="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent/15 blur-2xl" />
    <div class="relative mx-auto flex h-full max-w-xs flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-xl shadow-ink/5 transition duration-500 group-hover:-translate-y-1 group-hover:scale-[1.02]">
      <!-- Window chrome -->
      <div class="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span class="h-2 w-2 rounded-full bg-[#f87171]" />
        <span class="h-2 w-2 rounded-full bg-[#fbbf24]" />
        <span class="h-2 w-2 rounded-full bg-[#34d399]" />
        <span class="ml-2 h-2 flex-1 rounded-full bg-bg" />
      </div>

      <!-- Admin dashboard -->
      <div v-if="category === 'Admin Dashboards'" class="flex flex-1 gap-2 p-2.5">
        <div class="w-1/5 space-y-1.5 rounded-md bg-ink/90 p-1.5">
          <div v-for="n in 5" :key="n" class="h-1.5 rounded-full bg-bg/40" />
        </div>
        <div class="flex flex-1 flex-col gap-2">
          <div class="grid grid-cols-3 gap-1.5">
            <div v-for="n in 3" :key="n" class="h-6 rounded-md bg-bg" />
          </div>
          <div class="flex flex-1 items-end gap-1 rounded-md bg-bg p-1.5">
            <div v-for="h in [40, 65, 50, 80, 60, 95, 70]" :key="h" class="flex-1 rounded-sm bg-accent/70" :style="{ height: `${h}%` }" />
          </div>
        </div>
      </div>

      <!-- E-commerce -->
      <div v-else-if="category === 'E-commerce'" class="grid flex-1 grid-cols-3 gap-2 p-2.5">
        <div v-for="n in 6" :key="n" class="flex flex-col gap-1 rounded-md bg-bg p-1">
          <div class="flex-1 rounded bg-bg-alt" />
          <div class="h-1 w-3/4 rounded-full bg-ink/20" />
          <div class="h-1 w-1/3 rounded-full bg-accent/70" />
        </div>
      </div>

      <!-- Personal project -->
      <div v-else-if="category === 'Personal Projects'" class="flex flex-1 flex-col justify-center gap-2 p-4">
        <div class="h-2 w-1/3 rounded-full bg-accent/70" />
        <div class="h-3 w-4/5 rounded-full bg-ink/80" />
        <div class="h-3 w-3/5 rounded-full bg-ink/80" />
        <div class="mt-1 h-1.5 w-2/3 rounded-full bg-ink/15" />
        <div class="mt-2 h-5 w-1/4 rounded-full bg-ink" />
      </div>

      <!-- Web application (default) -->
      <div v-else class="flex flex-1 flex-col gap-2 p-2.5">
        <div class="flex items-center justify-between">
          <div class="h-2 w-1/4 rounded-full bg-ink/70" />
          <div class="flex gap-1">
            <div v-for="n in 3" :key="n" class="h-1.5 w-5 rounded-full bg-ink/15" />
          </div>
        </div>
        <div class="flex flex-1 gap-2">
          <div class="flex flex-1 flex-col justify-center gap-1.5 rounded-md bg-bg p-2">
            <div class="h-2 w-4/5 rounded-full bg-ink/70" />
            <div class="h-1.5 w-3/5 rounded-full bg-ink/20" />
            <div class="mt-1 h-3 w-1/3 rounded-full bg-accent/80" />
          </div>
          <div class="w-2/5 rounded-md bg-accent/20" />
        </div>
      </div>
    </div>
  </div>
</template>
