<template>
  <div class="login">
    <h1>这是一个登录页面</h1>
  </div>
 <div  class="index">
<div class="in">
            <input name="userName" type="text" class="inp" placeholder="账号" v-model="userName"/>
</div>
<div class="in">
    <input name="pwd" type="password" class="inp" placeholder="密码" v-model="pwd"/>
    </div>

<div class="in">
    <input class="sub" @click="onLogin" value="登录" type="submit">
       <div v-if="loginError">登录失败</div>
     
</div>
</div>
</template>

<script>
import {mapActions,mapState} from 'vuex'

export default {
    data(){
    return{
        userName: "",
        pwd: "",
        loginError: false
    }
    },
    computed:{
        ...mapState({
   user :state => state.user
        })


    },
    methods: {
   ...mapActions(["login"]),

   async onLogin(){
    await this.login({
        userName: this.userName,
        pwd: this.pwd

    });
if(this.user.data.data && this.user.data.data.userName){
    
    console.log(this.user.data.data)

  localStorage.setItem('name',this.user.data.data.userName);
   
 this.$router.push(`comment`);
        }  else    {
             this.loginError = true;
    
                   }

      }
    }
}
</script>


<style lang="scss" scoped>
.inp{
width:350px;
height: 50px;
border-radius: 6px;
background: pink;

}

.index{
    padding-top: 50px;
    margin: 0 auto;
    width: 1000px;
    height: 500px;
background: rgb(132, 218, 132);


}

.sub {
text-align: center;
width: 150px;
height: 60px;
color: white;
background: rgb(38, 190, 236);


}
.in {
  
    margin: 0 auto;
margin-bottom: 50px;
width:600px;
height: 50px;


}
</style>