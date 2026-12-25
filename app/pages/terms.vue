<script setup lang="ts">
definePageMeta({ sheet: 'slate' })
const { w } = useWords()
const [title, lead, date] = w.value.documents.terms as [string, string, string]
usePage(() => title, () => lead)
</script>

<template>
  <div><DocumentPage id="terms" sheet="slate" :title="title" :lead="lead" :date="date" /></div>
</template>
