$(document).ready(function () {
  var envelope = $("#envelope");
  var btn_open = $("#open");
  var btn_reset = $("#reset");

  envelope.click(function () {
    open();
  });
  btn_open.click(function () {
    open();
  });
  btn_reset.click(function () {
    close();
  });

  function open() {
    envelope.addClass("open").removeClass("close");
  }
  function close() {
    envelope.addClass("close").removeClass("open");
  }
});

    const btnOpen = document.getElementById('open');
    const btnClose = document.getElementById('reset');
    const audio = document.getElementById('miAudio');

    audio.loop = true; // true si quieres que se repita
    audio.volume = 1; // 0.0 - 1.0

    btnOpen.addEventListener('click', async () => {
      try {
        await audio.play();
        btnOpen.disabled = true;
        btnClose.disabled = false;
      } catch (err) {
        console.warn('No se pudo reproducir el audio:', err);
      }
    });

    btnClose.addEventListener('click', () => {
      audio.pause();
      btnOpen.disabled = false;
      btnClose.disabled = true;
    });

    btnOpen.disabled = false;
    btnClose.disabled = true;