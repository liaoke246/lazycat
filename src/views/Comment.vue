<template>

    <div class="homepage">
      
  <div class="text">
     <img src="../assets/logo.png" alt="">
   
    
     <p>{{name}}</p>
    
<textarea  class="com-input" v-model="content"></textarea>
<input type="submit" class="submit" @click="sComment">
  </div>



<div class="botton">
    
<div class="list">

<CommentCard
v-for="comment in commentz"
:key="comment.id"
:comment="comment"
/>

</div>

</div>

    </div>
</template>

<script>
import {mapActions,mapState} from 'vuex'
import CommentCard from './CommentCard.vue';

export default {
 components: {
CommentCard 
},
  data: function() {
  

    return {
      content:"",

      commentz:{},
        name: localStorage.getItem('name'),

       

     
    };
  },
   computed:{
        ...mapState({
   comments :state => state.comments
        })
   },

created() {
 window.addEventListener('beforeunload', e => this.beforeunloadHandler(e))
},
  async mounted() {
 
    // 在生命周期 mounted 中调用获取评论的方法
    await this.getComments();
  
  },

   destroyed() {
 window.removeEventListener('beforeunload', e => this.beforeunloadHandler(e))
},
  methods: {
  beforeunloadHandler(e) {

  fetch('http://139.198.191.73:8080/api/user/logout?token='+ localStorage.getItem("token"),
  {
  })
      console.log('关闭窗口之后')
    //
   this.$router.push('home');

    },
...mapActions(["commentf"]),

   async sComment(){
     await this.commentf({

        content: this.content,
        refId: "2050001",
        parentId:"0"
    });

   this.getComments();  
},


    // 根据类型获取评论列表
    async getComments() {
     

      // 在 fetch 中传入接口地址
      const res = await fetch('http://localhost:8080/api/comment/query?refId=2050001');
      const myJson = await res.json();
      this.commentz = myJson;
      
    }
  }



}




</script>

<style lang="scss" scoped>
.submit{
margin-left: 10px;

}

.botton{

  width: 1000px;
    
    background: rgb(163, 223, 95);
 margin: 0 auto;
}

.com-input{
    height: 120px;
    width: 600px;
}

img{

    height: 200px;
    widows: 200px;
    border-radius: 50%;

}

.text{
    margin-bottom: 50px;
    padding-top: 60px;
    margin: 0 auto;
    width: 1000px;
    height: 600px;
    background-image: url(../assets/back.jpg);
}


.homepage{
    margin: 0 auto;
height: 2000px;
width: 100%px;
background:rgb(165, 235, 165);

}


</style>