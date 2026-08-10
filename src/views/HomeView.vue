<template>
  <div class="home">
    <div v-if="posts.length > 0">
      <PostsList :posts="posts"></PostsList>
    </div>
    <div v-else>
      <Spinner></Spinner>
    </div>
  </div>
</template>

<script>
import Spinner from "../components/Spinner";
import getPosts from "@/composable/getPosts";
import PostsList from "../components/PostsList";
export default {
  components: {
    Spinner,
    PostsList,
  },
  setup() {
    let { posts, error, load } = getPosts();
    load();
    return { posts, error };
  },
};
</script>

<style>
.home {
  width: 1200px;
  margin: 0 auto;
  padding: 30px;
}
</style>
