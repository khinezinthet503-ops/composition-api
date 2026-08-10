<template>
  <div class="post">
    <router-link :to="{ name: 'detail', params: { id: post.id } }">
      <h3>
        {{ post.title }}
      </h3>
    </router-link>

    <p>{{ post.body }}</p>

    <div class="pill-container">
      <div v-for="tag in post.tags" :key="tag" class="pill">
        {{ tag }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ["post"],
  setup(props) {},
};
</script>

<style>
.post {
  max-width: 600px;
  margin: 20px auto;
  padding: 24px;
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  transition: transform 0.2s, box-shadow 0.2s;
  font-family: system-ui, -apple-system, sans-serif;
}

.post:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
}

.post a {
  text-decoration: none;
}

.post h3 {
  margin: 0 0 10px 0;
  font-size: 20px;
  font-weight: 600;
  color: #1e293b;
  transition: color 0.2s;
}

.post h3:hover {
  color: #2563eb;
}

.post p {
  margin: 0 0 16px 0;
  font-size: 15px;
  color: #64748b;
  line-height: 1.5;
}

.pill-container {
  display: flex;
  flex-wrap: nowrap;
  gap: 8px;
  overflow-x: auto;
  padding: 4px 0;
}

.pill {
  background: #f1f5f9;
  color: #475569;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  flex-shrink: 0;
}
</style>
