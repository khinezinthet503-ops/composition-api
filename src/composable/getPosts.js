import { ref } from "vue";

let getPosts = () => {
  let posts = ref([]);
  let error = ref("");

  let load = async () => {
    try {
      // await new Promise((resolve, reject) => {
      //   setTimeout(resolve, 2000);
      // });
      let respone = await fetch("http://localhost:3000/posts");
      if (respone.status === 400) {
        throw new Error("Not found url");
      }
      let datas = await respone.json();
      posts.value = datas;
    } catch (err) {
      error.value = err.message;
    }
  };
  return { posts, error, load };
};

export default getPosts;
