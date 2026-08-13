import * as jobModel from "../models/jobModel.js";

export async function getJobs(req, res) {
  try {
    const jobs = await jobModel.getAll();
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch jobs" });
  }
}

export async function getJob(req, res) {
  try {
    const job = await jobModel.getById(req.params.id);
    if (!job) return res.status(404).json({ error: "Job not found" });
    res.json(job);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch job" });
  }
}

export async function createJob(req, res) {
  try {
    const { title, company, location, description } = req.body;
    if (!title || !company || !location || !description) {
      return res.status(400).json({ error: "All fields are required" });
    }
    const job = await jobModel.create({
      title,
      company,
      location,
      description,
    });
    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ error: "Failed to create job" });
  }
}

export async function updateJob(req, res) {
  try {
    const { title, company, location, description } = req.body;
    if (!title || !company || !location || !description) {
      return res.status(400).json({ error: "All fields are required" });
    }
    const job = await jobModel.update(req.params.id, {
      title,
      company,
      location,
      description,
    });
    if (!job) return res.status(404).json({ error: "Job not found" });
    res.json(job);
  } catch (err) {
    res.status(500).json({ error: "Failed to update job" });
  }
}

export async function deleteJob(req, res) {
  try {
    const deleted = await jobModel.remove(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Job not found" });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: "Failed to delete job" });
  }
}
