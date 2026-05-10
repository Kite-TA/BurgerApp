/* ============================================
   BURGER KING APP — app.js
   ============================================ */

/* ── Estado global ── */
let qty = 1;

/* ── Navegación ── */

/**
 * Navega hacia adelante a la pantalla indicada (animación slideIn).
 * @param {string} id - ID de la pantalla destino (ej: 's2')
 */
function goTo(id) {
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.remove('active', 'back-anim');
  });

  const target = document.getElementById(id);
  target.classList.add('active');
  target.scrollTop = 0;
}

/**
 * Navega hacia atrás a la pantalla indicada (animación slideBack).
 * @param {string} id - ID de la pantalla destino (ej: 's1')
 */
function goBack(id) {
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.remove('active', 'back-anim');
  });

  const target = document.getElementById(id);
  target.classList.add('active', 'back-anim');
  target.scrollTop = 0;
}

/* ── Pantalla 1: Inicio ── */

/**
 * Selecciona el modo de entrega (Pick Up o Delivery).
 * @param {HTMLElement} el - Elemento .delivery-opt clickeado
 */
function selectDelivery(el) {
  document.querySelectorAll('.delivery-opt').forEach(o => {
    o.classList.remove('selected');
  });
  el.classList.add('selected');
}

/* ── Pantalla 3: Detalle de producto ── */

/**
 * Activa el botón clickeado en un grupo de toggles (Sí/No).
 * @param {HTMLElement} btn - Botón .toggle-btn clickeado
 */
function toggleOpt(btn) {
  const group = btn.parentElement;
  group.querySelectorAll('.toggle-btn').forEach(b => {
    b.classList.remove('active');
  });
  btn.classList.add('active');
}

/**
 * Cambia la cantidad del producto (mínimo 1).
 * @param {number} delta - +1 para aumentar, -1 para disminuir
 */
function changeQty(delta) {
  qty = Math.max(1, qty + delta);
  document.getElementById('qty').textContent = qty;
}