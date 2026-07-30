*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:Poppins,sans-serif;
}

body{
    height:100vh;
    background:url("snoop\ carregamento.png");
    background-size:cover;
    background-position:center;
    display:flex;
    justify-content:center;
    align-items:center;
    overflow:hidden;
}

.overlay{
    position:fixed;
    inset:0;
    background:rgba(0,0,0,.45);
    backdrop-filter:blur(4px);
}

.container{
    position:relative;
    z-index:2;
    display:flex;
    justify-content:center;
    align-items:center;
    width:100%;
    height:100%;
}

/* ENVELOPE */

.envelope{
    position:absolute;
    cursor:pointer;
    transition:all .8s ease;
}

.envelope img{
    width:260px;
}

.envelope p{
    color:white;
    text-align:center;
    margin-top:15px;
    font-size:18px;
}

/* CARTA */

.letter{

    position:absolute;

    width:330px;

    min-height:420px;

    background:white;

    border-radius:20px;

    padding:30px;

    box-shadow:0 20px 50px rgba(0,0,0,.35);

    transform:translateY(250px);

    opacity:0;

    transition:1s;

}

.letter h2{

    text-align:center;

    color:#ff4d6d;

    margin-bottom:20px;

}

.text{

    color:#444;

    line-height:1.8;

}