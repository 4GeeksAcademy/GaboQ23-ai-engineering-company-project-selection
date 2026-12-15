const form = document.getElementById('application-form');
const successBanner = document.getElementById('success-banner');
const summary = document.getElementById('application-summary');

const fields = [
  { id: 'contact-name', label: 'Nombre completo', missing: 'Introduce el nombre completo del responsable.' },
  { id: 'brand-name', label: 'Marca o empresa', missing: 'Introduce el nombre de la marca o empresa.' },
  { id: 'email', label: 'Email corporativo', missing: 'Introduce el email corporativo.' },
  { id: 'phone', label: 'Teléfono', missing: 'Introduce un teléfono de contacto.' },
  { id: 'market', label: 'Mercado principal', missing: 'Selecciona el mercado principal.' },
  { id: 'warehouses', label: 'Almacenes requeridos', missing: 'Selecciona al menos un almacén.', group: true },
  { id: 'monthly-orders', label: 'Pedidos mensuales estimados', missing: 'Introduce los pedidos mensuales estimados.' },
  { id: 'active-skus', label: 'SKUs activos', missing: 'Introduce la cantidad de SKUs activos.' },
  { id: 'return-rate', label: 'Tasa estimada de devoluciones (%)', missing: 'Introduce la tasa estimada de devoluciones.' },
  { id: 'carriers', label: 'Transportistas preferidos', group: true },
  { id: 'start-date', label: 'Fecha estimada de inicio', missing: 'Selecciona la fecha estimada de inicio.' },
  { id: 'notes', label: 'Notas adicionales' },
  { id: 'terms', label: 'Aceptación de términos', missing: 'Acepta los términos para continuar.' }
].map(field => {
  const controls = field.group
    ? Array.from(form.querySelectorAll(`input[name="${field.id}"]`))
    : [document.getElementById(field.id)];
  const error = document.getElementById(`error-${field.id}`);
  controls.forEach(control => control.setAttribute('aria-describedby', error.id));
  return { ...field, controls, error };
});

function messageFor(field) {
  const control = field.controls[0];
  if (field.group) {
    return field.missing && !field.controls.some(item => item.checked) ? field.missing : '';
  }
  if (control.type === 'checkbox') {
    return control.required && !control.checked ? field.missing : '';
  }
  if (control.validity.badInput) {
    return control.type === 'date'
      ? 'Introduce una fecha válida.'
      : 'Introduce un número válido.';
  }
  if (!control.value.trim()) return control.required ? field.missing : '';
  if (control.validity.typeMismatch) return 'Introduce un email válido, por ejemplo nombre@empresa.com.';
  if (field.id === 'phone' && !/\d/.test(control.value)) return 'Introduce un teléfono que incluya números.';
  if (control.validity.rangeUnderflow || control.validity.rangeOverflow) {
    return field.id === 'return-rate'
      ? 'Introduce una tasa entre 0 y 100 %.'
      : `Introduce un valor de al menos ${control.min}.`;
  }
  if (control.validity.stepMismatch) {
    return field.id === 'return-rate'
      ? 'Introduce la tasa con un máximo de un decimal.'
      : 'Introduce un número entero.';
  }
  return '';
}

function setFieldState(field, message, showSuccess) {
  field.error.textContent = message;
  field.error.classList.toggle('hidden', !message);
  field.controls.forEach(control => {
    control.setAttribute('aria-invalid', message ? 'true' : 'false');
    control.classList.toggle('border-slate-300', !message && !showSuccess);
    control.classList.toggle('border-red-600', Boolean(message));
    control.classList.toggle('ring-2', Boolean(message) || showSuccess);
    control.classList.toggle('ring-red-500', Boolean(message));
    control.classList.toggle('border-green-600', showSuccess);
    control.classList.toggle('ring-green-500', showSuccess);
  });
}

function validate(field) {
  const message = messageFor(field);
  const hasValue = field.group
    ? field.controls.some(control => control.checked)
    : field.controls[0].type === 'checkbox'
      ? field.controls[0].checked
      : Boolean(field.controls[0].value.trim());
  setFieldState(field, message, !message && hasValue);
  return !message;
}

function hideSuccess() {
  successBanner.classList.add('hidden');
  successBanner.setAttribute('aria-hidden', 'true');
  summary.replaceChildren();
}

function summaryValue(field) {
  if (field.group) {
    return field.controls.filter(control => control.checked).map(control => control.value).join(', ') || 'No indicado';
  }
  const control = field.controls[0];
  if (control.type === 'checkbox') return control.checked ? 'Aceptados' : 'No aceptados';
  if (control.tagName === 'SELECT') return control.selectedOptions[0].textContent;
  return control.value.trim() || 'No indicado';
}

function showSummary() {
  summary.replaceChildren();
  fields.forEach(field => {
    const row = document.createElement('div');
    const label = document.createElement('dt');
    const value = document.createElement('dd');
    label.className = 'font-semibold';
    value.className = 'break-words';
    label.textContent = field.label;
    value.textContent = summaryValue(field);
    row.append(label, value);
    summary.append(row);
  });
  successBanner.classList.remove('hidden');
  successBanner.setAttribute('aria-hidden', 'false');
  successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

fields.forEach(field => {
  field.controls.forEach(control => {
    const update = () => {
      hideSuccess();
      validate(field);
    };
    control.addEventListener('input', update);
    control.addEventListener('change', update);
    control.addEventListener('blur', () => validate(field));
  });
});

form.addEventListener('submit', event => {
  event.preventDefault();
  hideSuccess();
  let firstInvalid;
  fields.forEach(field => {
    if (!validate(field) && !firstInvalid) firstInvalid = field.controls[0];
  });
  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }
  showSummary();
});

form.addEventListener('reset', () => {
  fields.forEach(field => {
    field.error.textContent = '';
    field.error.classList.add('hidden');
    field.controls.forEach(control => {
      control.removeAttribute('aria-invalid');
      control.classList.remove('border-red-600', 'border-green-600', 'ring-2', 'ring-red-500', 'ring-green-500');
      control.classList.add('border-slate-300');
    });
  });
  hideSuccess();
});

form.noValidate = true;
