<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import JobList from "./components/JobList.vue";
import PostJobForm from "./components/PostJobForm.vue";

const API_URL = import.meta.env.VITE_API_URL;

const jobs = ref([]);
const editingJob = ref(null);

async function fetchJobs() {
  const res = await axios.get(`${API_URL}/jobs`);
  jobs.value = res.data;
}

async function handleCreate(newJob) {
  await axios.post(`${API_URL}/jobs`, newJob);
  await fetchJobs();
}

async function handleUpdate(updatedJob) {
  await axios.put(`${API_URL}/jobs/${updatedJob.id}`, updatedJob);
  editingJob.value = null;
  await fetchJobs();
}

async function handleDelete(id) {
  await axios.delete(`${API_URL}/jobs/${id}`);
  await fetchJobs();
}

onMounted(fetchJobs);
</script>

<template>
  <div style="max-width: 900px; margin: 2rem auto; font-family: sans-serif">
    <h1>JobBoard ZA</h1>

    <PostJobForm
      :editing-job="editingJob"
      @create="handleCreate"
      @update="handleUpdate"
      @cancel-edit="editingJob = null"
    />

    <JobList :jobs="jobs" @edit="editingJob = $event" @delete="handleDelete" />
  </div>
</template>
