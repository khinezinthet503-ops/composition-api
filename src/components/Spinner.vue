<template>
  <div class="spin"></div>
</template>

<script>
export default {};
</script>

<style>
.spin {
  width: 40px;
  height: 40px;
  border: 1px solid transparent;
  border-radius: 50px;
  border-top: 1px solid red;
  margin: 30px auto;
  animation: spin 1s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
