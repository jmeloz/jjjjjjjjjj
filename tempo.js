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
    background:url("fundow.png") center/cover no-repeat;
}

body::before{
    content:"";
    position:fixed;
    inset:0;
    background:rgba(0,0,0,.45);
    backdrop-filter:blur(8px);
}

.player{
    position:relative;
    z-index:2;
    width:340px;
    background:rgba(255,255,255,.12);
    backdrop-filter:blur(15px);
    border-radius:25px;
    padding:30px;
    text-align:center;
    color:white;
    box-shadow:0 20px 40px rgba(0,0,0,.35);
}

.cover{
    width:220px;
    height:220px;
    object-fit:cover;
    border-radius:20px;
    margin-bottom:20px;
    box-shadow:0 10px 25px rgba(0,0,0,.4);
}

h2{
    margin-bottom:8px;
}

#artist{
    opacity:.8;
    margin-bottom:25px;
}

#play{
    width:70px;
    height:70px;
    border:none;
    border-radius:50%;
    font-size:28px;
    cursor:pointer;
    background:#ff4d6d;
    color:white;
    transition:.3s;
}

#play:hover{
    transform:scale(1.1);
}
.progress{
    width:100%;
    height:8px;
    background:rgba(255,255,255,.3);
    border-radius:20px;
    margin-top:25px;
    overflow:hidden;
}

#progress-bar{
    width:0%;
    height:100%;
    background:#ff4d6d;
    transition:.1s;
}

.time{
    display:flex;
    justify-content:space-between;
    margin-top:10px;
    font-size:14px;
    color:white;
}
@keyframes girar {
    from{
        transform:rotate(0deg);
    }
    to{
        transform:rotate(360deg);
    }
}

.tocando{
    animation:girar 8s linear infinite;
}


#stars{
    position:fixed;
    inset:0;
    overflow:hidden;
    pointer-events:none;
    z-index:1;
}

.star{
    position:absolute;
    bottom:-20px;
    color:#ffe66d;
    font-size:18px;
    animation:subir 6s linear forwards;
    text-shadow:0 0 10px #fff8a5;
}

@keyframes subir{

    from{
        transform:translateY(0) scale(.5);
        opacity:0;
    }

    20%{
        opacity:1;
    }

    to{
        transform:translateY(-110vh) scale(1.2);
        opacity:0;
    }

}