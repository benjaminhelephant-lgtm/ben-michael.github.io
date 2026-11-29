<!DOCTYPE html>
<html>
  <head>
    <title>Ben's Corner</title>
    <style>
      body {
        background: linear-gradient(lightpink, turquoise);
        min-height: 100vh;
        color: black;
        margin: 0 auto;
        padding: 10px;
        max-width: 700px;
      }
      h1 {
         text-align: center;
         font-family: Georgia, serif;
         color: Red;
      }
      a {
        color: indigo;
      }
      a:hover {
        color: red;
      }
      .facts {
        background-color: mistyrose;
        border: 2px solid darkblue;
        padding: 20px 20px;
        border-radius: 5px;
      }
      #chattable {
        width: 100%;
        max-width: 1200px;
        height: 300px;
      }
    </style>
    <link rel="icon" type="image/png" href="images-and-gifs/bens-corner2.png">
    <script src="https://iframe.chat/scripts/main.min.js"></script>
  </head>
  <body>
  <h1>
  Ben's Corner - Homepage
  </h1>
    <h2>Welcome to Ben's corner!</h2>
  <nav>
    <ul>
      <li><a href="#favthings">my favourite things</a></li>
      <li><a href="#who">who am I?</a></li>
      <li><a href="#comments">comments (my favourite addition lol)</a></li>
    </ul>
  </nav>
      <a href="site-pages/easter-egg.html">
        <img src="/images-and-gifs/mr-bean-waving.gif">
      </a>
    
  <p>
    This is where I will talk all about Tokipona and other things, and maybe even add some lessons (who knows?!) By the way, this website is best viewed on desktop, but it is still fine to look at on the phone!
  </p>
  <p>
    By the way, I am also planning on publishing a few games and putting them on this site! I can't wait to release something here so you guys can see it (even if it's just my own family and friends)
  </p>
  <div id="favthings"
  <hr>
  <h2> My favourite things to do </h2>
  <ul>
    <li>Making games (new hobby lol)</li>
    <li>Learning constructed languages (conlangs)</li>
    <li>Cooking</li>
    <li>Eating</li>
    <li>Learning something new (please recommend new cheap hobbies to me - I would love that!)</li>
  </ul>
  </div>
  <hr>
  <h2>
    These are some ways to get into Tokipona!
  </h2>
  <ul>
  <li><a href="https://mun.la/" target="_blank">jan Kekan San's mun.la</a></li>
  <li>Toki Pona: The language of good as a <a href="https://upload.wikimedia.org/wikipedia/commons/4/40/Toki_Pona_The_Language_of_Good.pdf?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original" target="_blank">pdf</a> or as a <a href="https://www.amazon.com.au/Toki-Pona-Language-Sonja-Lang/dp/0978292308?source=ps-sl-shoppingads-lpcontext&psc=1&smid=ANEGB3WVEVKZB" target="_blank">physical copy</a></li>
  <li><a href="https://wasona.com/" target="_blank">"Wasona course on Toki Pona (a bit like duolingo!)</a></li>
  <li><a href="https://lipu-sona.pona.la/" target="_blank">lipu sona pona (toki pona course)</a></li>
  </ul>
  <hr>
  <div id="who">
  <details>
    <summary>Who am I?</summary>
    <p class="facts"> Well, my name is Ben Michael, hence the name of this site! I am a passionate hobbyist who loves coding, cooking and Tokipona. I decided I wanted to make a website so that I could show people my <strong>little corner</strong> of the internet and entertain an audience that everybody knows is just my family &starf;</p>
  </details><br>
  </div>
  <details>
    <summary>Just practise for embedding videos and sounds - I hope you don't mind!</summary>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/jNQXAC9IVRw?si=Vbpahyw7oEr0Yyfa" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    <p>By the way (this is cool), this was the first ever YouTube video ever! Listen to all those people in the background who didn't even know what YouTube was!</p>
    <p>Here is a sound:</p>
    <button onclick="new Audio('https://files.catbox.moe/ymcr96.mp3').play()">CLICK FOR A SOUND!</button>
  </details>
  
  <details>
  <summary>List of toki pona rants (more soon)</summary>
  <ul>
  <li>Coming soon - Can "mi" go with "li" if there are multiple verbs?</li>
  </ul>
  </details>
  <div id="comments">
  <h2> Recommendations for anything! </h2>
  <iframe src="https://iframe.chat/embed?chat=homepage" id="chattable"></iframe>
  </div>
  
  </body>
  <script>
    function playSound(url) {
      new Audio(url).play;
    }
  </script>
  <script>
                        chattable.initialize({
                            stylesheet: "/path/to/your/chattable.css"
                        });
                    </script>
</html>
