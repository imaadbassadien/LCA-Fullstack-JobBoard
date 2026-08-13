<script setup>
defineProps({
  jobs: {
    type: Array,
    required: true,
  },
});

const emit = defineEmits(["edit", "delete"]);
</script>

<template>
  <h2>Jobs</h2>
  <ul style="list-style: none; padding: 0">
    <li
      v-for="job in jobs"
      :key="job.id"
      style="
        border: 1px solid #ccc;
        padding: 1rem;
        margin-bottom: 0.75rem;
        border-radius: 6px;
      "
    >
      <h3 style="margin: 0 0 0.25rem">{{ job.title }}</h3>
      <p style="margin: 0 0 0.25rem">
        <strong>Company:</strong> {{ job.company }}
      </p>
      <p style="margin: 0 0 0.25rem">
        <strong>Location:</strong> {{ job.location }}
      </p>
      <p style="margin: 0 0 0.75rem">
        <strong>Description:</strong> {{ job.description }}
      </p>
      <button @click="emit('edit', job)">Edit</button>
      <button @click="emit('delete', job.id)" style="margin-left: 0.5rem">
        Delete
      </button>
    </li>
  </ul>
  <p v-if="jobs.length === 0">No jobs posted yet.</p>
</template>
