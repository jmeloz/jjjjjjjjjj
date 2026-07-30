*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:Arial, Helvetica, sans-serif;
}

body{
    height:100vh;
    display:flex;
    justify-content:center;
    align-items:center;
    background:url("fundao.png") center/cover no-repeat;
    overflow:hidden;
}

.overlay{
    position:fixed;
    inset:0;
    background:rgba(0,0,0,.45);
    backdrop-filter:blur(6px);
}

.container{
    position:relative;
    z-index:2;
    text-align:center;
    color:white;
}

h1{
    margin-bottom:25px;
}

.phone{
    width:320px;
    height:620px;
    background:#111;
    border-radius:35px;
    padding:15px;
    box-shadow:0 20px 40px rgba(0,0,0,.4);
    margin:auto;
}

.phone img{
    width:100%;
    height:100%;
    object-fit:cover;
    border-radius:20px;
    transition:.5s;
}


#message{
    margin-top:25px;
    font-size:20px;
    font-weight:bold;
    color:white;
}