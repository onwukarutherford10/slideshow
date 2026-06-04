// Let's get it Started
const languages = document.querySelector('.lang');
const lang = [
    'HTML',
    'CSS',
    'JavaScript',
    'Ball'
]

let i = 0;
function showLangauge(){
    languages.innerHTML = lang[i]
     i++;
     
    if(i>= lang.length){
      i = 0;
    }
}
showLangauge()
setInterval(showLangauge, 2000)

