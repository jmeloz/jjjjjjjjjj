*{

margin:0;
padding:0;
box-sizing:border-box;

}

body{

height:100vh;

background:url("assets/snoop carregamento.png");

background-size:cover;

background-position:center;

display:flex;

justify-content:center;

align-items:center;

overflow:hidden;

font-family:Poppins,sans-serif;

}

.overlay{

position:absolute;

width:100%;
height:100%;

background:rgba(0,0,0,.45);

backdrop-filter:blur(3px);

}

.loading{

position:relative;

z-index:10;

width:320px;

text-align:center;

}

.lock{

width:110px;

margin-bottom:40px;

animation:float 2.5s infinite ease-in-out;

filter:drop-shadow(0 0 18px oklch(64.284% 0.25824 5.264 / 0.068));

}

@keyframes float{

0%{

transform:translateY(0px);

}

50%{

transform:translateY(-12px);

}

100%{

transform:translateY(0px);

}

}

h2{

color:white;

font-weight:500;

margin-bottom:25px;

letter-spacing:.5px;

}

.progress{

width:100%;

height:10px;

background:rgba(255,255,255,.2);

border-radius:30px;

overflow:hidden;

}

.bar{

width:0%;

height:100%;

background:linear-gradient(90deg,#E790A0,#ff8080);

border-radius:30px;

transition:.2s;

}

#percent{

margin-top:18px;

color:white;

font-size:18px;

font-weight:600;

letter-spacing:1px;

}