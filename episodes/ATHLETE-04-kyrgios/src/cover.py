import re
s=open('web/index.html').read()
s=s.replace("window.seek=seek;","window.seek=seek;window.addEventListener('load',async()=>{await seek(19.7);document.getElementById('cap').style.display='none';document.getElementById('score').style.display='none';document.querySelectorAll('.lab').forEach(e=>e.style.display='none');document.getElementById('stage').style.transform='none'});")
open('web/cover.html','w').write(s)
