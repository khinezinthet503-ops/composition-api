import { ref } from "vue";

let getPost = (id) => {
  let post = ref(null);
  let error = ref("");

  let load = async () => {
    try {
      let respone = await fetch("http://localhost:3000/posts/" + id);
      if (respone.status == 404) {
        throw new Error("Not found url");
      }
      let data = await respone.json();
      post.value = data;
    } catch (err) {
      error.value = err.message;
    }
  };
  return { post, error, load };
};
export default getPost;
