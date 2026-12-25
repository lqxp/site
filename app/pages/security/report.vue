<script setup lang="ts">
definePageMeta({ sheet: 'green' })
const { w } = useWords()
const [title, lead, date] = w.value.documents.report as [string, string, string]
usePage(() => title, () => lead)
</script>

<template>
  <div><DocumentPage id="report" sheet="green" :title="title" :lead="lead" :date="date" /></div>
</template>
