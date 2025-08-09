<template>
  <div id="nav">
  
    <router-link to="register">register</router-link>
    <router-link to="login"> | login</router-link>
   
  </div>
  <router-view></router-view>
</template>

<script>
export default {
  
 async mounted() {
   await this.letRegister();
 },

  methods: {
    async letRegister() {





    }
  },
}


</script>

<style lang="scss">
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

#nav {
  padding: 30px;

  a {
    font-weight: bold;
    color: #2c3e50;

    &.router-link-exact-active {
      color: #0f472e;
    }
  }
}
</style>
