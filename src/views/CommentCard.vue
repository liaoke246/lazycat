<template>
    <div class="comment">
        <div>
        <div class="header">

        </div>
        <div>{{comment && comment.name}}</div>
        </div>
        <div class="inner">
            <p class="font">{{comment && comment.content}}</p>
            
            <div class="time">发送时间:{{comment && comment.created}}</div>
            </div>
            
    </div>
</template>

<script>
export default {
    name: 'commentCard',
    props: ['comment'],



    methods: {
        
    },

}
</script>


<style lang="scss" scoped>
.font{
  
    height: 50px;
}

    .comment{
        
        margin: 0 auto;
        margin-bottom: 20px;
        background: white;
        height: 180px;
        width: 800px;
        border-radius: 20px;
        display: flex;
    .header{
        margin-left: 40px;
        margin-top: 40px;
        background-image:url(../assets/logo.png) ;
        background-size:cover;
        width: 100px;
        height: 100px;
        border-radius:50% ;
        margin-right: 50px;
    }
    .inner{
        background: rgb(170, 197, 231);
        margin-top: 40px;
        width: 550px;
        height: 100px;
           
    }
 .time{
             
             font-size: 10px;
          
            }

    }
</style>