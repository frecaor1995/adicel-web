// Validación básica del formulario de contacto
const form = document.getElementById('contact-form');

if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();

    const nombre = form.elements['nombre'];
    const email = form.elements['email'];
    const telefono = form.elements['telefono'];
    const mensaje = form.elements['mensaje'];
    const acepto = form.elements['acepto'];

    const errors = {
      nombre: '',
      email: '',
      telefono: '',
      mensaje: '',
      acepto: ''
    };

    if (!nombre.value.trim()) {
      errors.nombre = 'Por favor ingresa tu nombre completo.';
    }

    if (!email.value.trim() || !/^\S+@\S+\.\S+$/.test(email.value)) {
      errors.email = 'Ingresa un correo válido.';
    }

    if (!telefono.value.trim() || telefono.value.trim().length < 7) {
      errors.telefono = 'Ingresa un teléfono válido.';
    }

    if (!mensaje.value.trim()) {
      errors.mensaje = 'Describe brevemente tu proyecto o consulta.';
    }

    if (!acepto.checked) {
      errors.acepto = 'Debes aceptar la política de datos personales.';
    }

    Object.keys(errors).forEach(key => {
      const fieldError = document.getElementById(`error-${key}`);
      if (fieldError) {
        fieldError.textContent = errors[key];
      }
    });

    const hasError = Object.values(errors).some(value => value !== '');

    if (!hasError) {
      const formData = {
        nombre: nombre.value.trim(),
        empresa: form.elements['empresa'].value.trim(),
        email: email.value.trim(),
        telefono: telefono.value.trim(),
        servicio: form.elements['servicio'].value,
        mensaje: mensaje.value.trim()
      };

      console.log('Envío simulado de formulario', formData);
      alert('Gracias por tu solicitud. Pronto nos contactaremos contigo.');
      form.reset();
    }
  });
}
