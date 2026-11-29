document.querySelectorAll('.form-coment').forEach(function (form) {
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    var status = form.querySelector('.status-form');
    var botao = form.querySelector('button[type="submit"]');

    botao.disabled = true;
    status.className = 'status-form';
    status.textContent = 'Enviando...';

    try {
      var resposta = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });

      if (resposta.ok) {
        form.reset();
        status.className = 'status-form ok';
        status.textContent = 'Obrigada pelo comentário! Ele vai aparecer aqui depois de revisado.';
      } else {
        status.className = 'status-form erro';
        status.textContent = 'Não foi possível enviar agora. Tente novamente em instantes.';
      }
    } catch (erro) {
      status.className = 'status-form erro';
      status.textContent = 'Erro de conexão. Verifique sua internet e tente de novo.';
    }

    botao.disabled = false;
  });
});
