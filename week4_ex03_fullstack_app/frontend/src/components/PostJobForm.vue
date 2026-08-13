<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  editingJob: {
    type: Object,
    default: null,
  },
});

const emit = defineEmits(["create", "update", "cancel-edit"]);

const form = ref({
  title: "",
  company: "",
  location: "",
  description: "",
});

watch(
  () => props.editingJob,
  (job) => {
    if (job) {
      form.value = {
        title: job.title,
        company: job.company,
        location: job.location,
        description: job.description,
      };
    } else {
      form.value = { title: "", company: "", location: "", description: "" };
    }
  },
  { immediate: true },
);

function onSubmit() {
  const { title, company, location, description } = form.value;
  if (!title || !company || !location || !description) {
    alert("All fields are required");
    return;
  }

  if (props.editingJob) {
    emit("update", {
      id: props.editingJob.id,
      title,
      company,
      location,
      description,
    });
  } else {
    emit("create", { title, company, location, description });
    form.value = { title: "", company: "", location: "", description: "" };
  }
}
</script>

<template>
  <h2>{{ editingJob ? "Edit Job" : "Post a New Job" }}</h2>
  <form
    @submit.prevent="onSubmit"
    style="display: grid; gap: 0.5rem; max-width: 400px"
  >
    <input v-model="form.title" placeholder="Title" required />
    <input v-model="form.company" placeholder="Company" required />
    <input v-model="form.location" placeholder="Location" required />
    <textarea
      v-model="form.description"
      placeholder="Description"
      rows="4"
      required
    ></textarea>
    <button type="submit">{{ editingJob ? "Update Job" : "Add Job" }}</button>
    <button v-if="editingJob" type="button" @click="emit('cancel-edit')">
      Cancel
    </button>
  </form>
</template>
