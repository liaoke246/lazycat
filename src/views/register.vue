<template>




  <div class="register">
    <h1>这是一个注册页面</h1>
  </div>
  <div method="post" action="www.kksk.xyz/api/user/reg" class="index">
<div class="in">
            <input name="userName" type="text" class="inp" placeholder="账号"/>
</div>
<div class="in">
    <input name="pwd" type="password" class="inp" placeholder="密码"/>
    </div>
<div class="in">
    <input name="repwd" type="password" class="inp" placeholder="确认密码"/>
</div>
<div class="in">
    <input type="submit" value="注册校验" class="sub">
</div>
</div>
</template>

<script>
export default {
    
data(){

    return{
        userName:"",
        passowrd:"",
        registerError:""
    }
},

    methods: {

},

computed: {




    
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

width: 100px;
height: 60px;
color: white;
background: rgb(38, 190, 236);
border-radius: 10px;

}
.in {
  
    margin: 0 auto;
margin-bottom: 50px;
width:600px;
height: 50px;


}
</style>