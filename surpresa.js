*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:Poppins,sans-serif;
}

body{

    height:100vh;

    background:url("assets/wallpaper.jfif");
    background-size:cover;
    background-position:center;

    display:flex;
    justify-content:center;
    align-items:center;

    overflow:hidden;

}

.overlay{

    position:absolute;
    width:100%;
    height:100%;

    background:rgba(0,0,0,.45);
    backdrop-filter:blur(4px);

}

.container{

    position:relative;
    z-index:10;

    width:90%;
    max-width:400px;

    text-align:center;

    color:white;

}

h1{

    font-size:34px;
    margin-bottom:10px;

}

.subtitle{

    opacity:.9;
    margin-bottom:35px;

}

.cards{

    display:grid;
    grid-template-columns:1fr 1fr;
    gap:18px;

}

.card{

    height:120px;

    background:rgba(255,255,255,.08);

    backdrop-filter:blur(18px);

    border:1px solid rgba(255,255,255,.15);

    border-radius:25px;

    display:flex;
    flex-direction:column;
    justify-content:center;
    align-items:center;

    text-decoration:none;

    color:white;

    transition:.35s;

}

.card:hover{

    transform:scale(1.05);

    background:rgba(255,255,255,.15);

}

/* ÍCONES PNG */

.card img{

    width:60px;
    height:60px;

    object-fit:contain;

    display:block;

    margin-bottom:10px;

}

/* TEXTO */

.card span{

    font-size:15px;
    margin-top:5px;

}