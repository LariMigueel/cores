
document.addEventListener('DOMContentLoaded', function(){
  // Hamburger toggle
  var hamburger = document.getElementById('hamburger');
  var menu = document.getElementById('menu');
  if(hamburger && menu){
    hamburger.addEventListener('click', function(){
      var expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      menu.classList.toggle('show');
    });
  }

  // submenu toggles
  document.querySelectorAll('.has-sub .sub-toggle').forEach(function(btn){
    btn.addEventListener('click', function(e){
      var parent = btn.parentElement;
      var expanded = parent.getAttribute('aria-expanded') === 'true';
      parent.setAttribute('aria-expanded', String(!expanded));
    });
  });

  // Modal
  var modal = document.getElementById('demo-modal');
  var openModal = document.getElementById('open-modal');
  var closeModal = document.getElementById('modal-close');
  if(openModal && modal){
    openModal.addEventListener('click', function(){ modal.setAttribute('aria-hidden','false'); });
  }
  if(closeModal && modal){
    closeModal.addEventListener('click', function(){ modal.setAttribute('aria-hidden','true'); });
  }
  modal.addEventListener('click', function(e){
    if(e.target === modal) modal.setAttribute('aria-hidden','true');
  });

  // Toasts
  var toasts = document.getElementById('toasts');
  document.querySelectorAll('[data-toast]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var text = btn.getAttribute('data-toast') || 'Ação';
      var t = document.createElement('div');
      t.className='toast show'; t.textContent = text;
      toasts.appendChild(t);
      setTimeout(function(){ t.classList.remove('show'); t.remove(); }, 3000);
    });
  });

  // simple form validation (visual)
  document.querySelectorAll('form').forEach(function(form){
    form.addEventListener('submit', function(e){
      if(!form.checkValidity()){
        e.preventDefault();
        form.querySelectorAll(':invalid')[0].focus();
        alert('Por favor, corrija os campos destacados.');
      } else {
        e.preventDefault();
        alert('Simulação: formulário enviado com sucesso.');
        form.reset();
      }
    });
  });
});
