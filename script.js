 document.getElementById('year').textContent = new Date().getFullYear();

    // Theme toggle
    const themeBtn = document.getElementById('themeBtn');
    const page = document.getElementById('page');
    themeBtn.addEventListener('click', ()=>{
      page.classList.toggle('dark');
      themeBtn.textContent = page.classList.contains('dark') ? '☀️' : '🌙';
    });

    // Simple contact form handling (no backend) — validate & show a small success message
    const form = document.getElementById('contactForm');
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if(!name || !email || !message){
        alert('Please fill all fields.');
        return;
      }

      // Simulate sending — show a quick toast
      showToast('Thanks ' + name + '! Message saved in console.');
      console.log({name,email,message,when:new Date().toISOString()});
      form.reset();
    });

    // tiny toast helper
    function showToast(txt){
      const t = document.createElement('div');
      t.textContent = txt;
      Object.assign(t.style,{position:'fixed',right:'18px',bottom:'18px',background:'rgba(2,6,23,0.9)',color:'#fff',padding:'10px 14px',borderRadius:'10px',zIndex:9999});
      document.body.appendChild(t);
      setTimeout(()=>t.style.opacity='0',2200);
      setTimeout(()=>t.remove(),2600);
    }