<script setup lang="ts">
definePageMeta({ sheet: 'slate' })
const { w } = useWords()
const [title, lead, date] = w.value.documents.privacy as [string, string, string]
usePage(() => title, () => lead)
</script>

<template>
  <div><DocumentPage id="privacy" sheet="slate" :title="title" :lead="lead" :date="date" /></div>
</template>
