document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.formulario');
  const pagoTarjeta = document.getElementById('pago-tarjeta');
  const pagoEfectivo = document.getElementById('pago-efectivo');
  const infoTarjeta = document.querySelector('.info-tarjeta');

  function toggleTarjeta() {
    infoTarjeta.style.display = pagoTarjeta.checked ? 'block' : 'none';
    Array.from(infoTarjeta.querySelectorAll('input')).forEach(i => i.required = pagoTarjeta.checked);
  }

  pagoTarjeta.addEventListener('change', toggleTarjeta);
  pagoEfectivo.addEventListener('change', toggleTarjeta);
  toggleTarjeta();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);
    fetch('process_order.php', {
      method: 'POST',
      body: data
    })
    .then(res => res.json())
    .then(json => {
      if (json.success) {
        alert('Pedido registrado. ID: ' + json.order_id);
        localStorage.removeItem('lp_cart');
        window.location.href = 'AP2.html';
      } else {
        alert('Error al procesar: ' + json.message);
      }
    }).catch(err => alert('Error en la conexión.'))
  });
});
