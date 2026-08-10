<template>
  <form @submit.prevent="create">
    <label> Title</label>
    <input type="text" required v-model="title" />
    <label>Body</label>
    <textarea required v-model="body"></textarea>
    <label> Tags(hit enter to add a tag)</label>
    <input type="text" v-model="tag" @keydown.enter.prevent="handleKey" />
    <div class="pill-container">
      <div v-for="tag in tags" :key="tag" class="pill">
        {{ tag }}
      </div>
    </div>
    <button>Create</button>
  </form>
</template>

<script>
import { ref } from "vue";

export default {
  setup() {
    let title = ref("");
    let body = ref("");
    let tag = ref("");
    let tags = ref([]);

    let handleKey = () => {
      if (!tags.value.includes(tag.value)) {
        tags.value.push(tag.value);
      }
      tag.value = "";
    };
    let create = async () => {
      const respone = await fetch("http://localhost:3000/posts");
      const posts = await respone.json();
      let nextId = 1;
      if (posts.length > 0) {
        const lastPost = posts[posts.length - 1];
        const parsedId = Number(lastPost.id);
        // If the last ID is a valid number, increment it. Otherwise, use posts.length + 1
        nextId = !isNaN(parsedId) ? parsedId + 1 : posts.length + 1;
      }
      await fetch("http://localhost:3000/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: nextId,
          title: title.value,
          body: body.value,
          tags: tags.value,
        }),
      });
    };

    return { title, body, tag, tags, handleKey, create };
  },
};
</script>

<style>
form {
  max-width: 450px;
  margin: 40px auto;
  padding: 30px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-family: system-ui, -apple-system, sans-serif;
}

form label {
  font-weight: 600;
  font-size: 14px;
  color: #333333;
  margin-top: 8px;
}

form input[type="text"],
form textarea {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 15px;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
  box-sizing: border-box;
}

form textarea {
  resize: vertical;
  min-height: 120px;
}

form input[type="text"]:focus,
form textarea:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}

form button {
  margin-top: 16px;
  background-color: #2563eb;
  color: white;
  padding: 12px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

form button:hover {
  background-color: #1d4ed8;
}
.pill-container {
  display: flex;
  flex-wrap: nowrap;
  gap: 10px;
  overflow-x: auto;
  padding: 4px 0;
}

.pill {
  background: #e2e8f0;
  color: #475569;
  padding: 8px 18px;
  border-radius: 50px;
  font-size: 14px;
  font-weight: 500;
  font-family: system-ui, -apple-system, sans-serif;
  white-space: nowrap;
  flex-shrink: 0;
}
</style>
