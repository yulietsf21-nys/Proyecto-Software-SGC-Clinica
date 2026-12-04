document.getElementById('form-login').addEventListener('submit', async function(e) {
  e.preventDefault();

  const correoInput = document.getElementById('correo');
  const contrasenaInput = document.getElementById('contrasena');
  const correo = correoInput.value.trim();
  const contrasena = contrasenaInput.value;
  const alertaDiv = document.getElementById('mensaje-alerta');
  const btnIngresar = document.getElementById('btnIngresar');

  alertaDiv.innerHTML = '';
  if (btnIngresar) {
    btnIngresar.disabled = true;
    btnIngresar.textContent = 'Validando...';
  }

  try {
    const respuesta = await fetch('http://127.0.0.1:8000/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ correo, contrasena })
    });

    const resultado = await respuesta.json().catch(() => ({}));

    if (respuesta.ok && !resultado.error) {
      alertaDiv.innerHTML = `<div class="alert alert-success">${resultado.mensaje || 'Inicio de sesión exitoso'}</div>`;
      console.log('Respuesta login:', resultado);

      const datosUsuario = resultado.usuario || resultado.data || resultado;
      localStorage.setItem('usuarioRol', datosUsuario.rol || datosUsuario.tipo_usuario || 'Administrador');
      localStorage.setItem('usuarioNombre', datosUsuario.nombre || datosUsuario.correo || correo);

      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1000);
    } else {
      alertaDiv.innerHTML = `<div class="alert alert-danger"><i class="bi bi-exclamation-circle-fill me-2"></i>Usuario o contraseña incorrectos</div>`;
      correoInput.value = '';
      contrasenaInput.value = '';
      correoInput.focus();
      if (btnIngresar) {
        btnIngresar.disabled = false;
        btnIngresar.textContent = 'Ingresar';
      }
    }
  } catch (error) {
    console.error('Error de conexión:', error);
    alertaDiv.innerHTML = `<div class="alert alert-danger"><i class="bi bi-wifi-off me-2"></i>No se pudo conectar con el servidor.</div>`;
    if (btnIngresar) {
      btnIngresar.disabled = false;
      btnIngresar.textContent = 'Ingresar';
    }
  }
});