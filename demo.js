const demo = document.querySelector('.demo');
const reply = demo.querySelector('[data-reply]');
const status = demo.querySelector('[data-status]');
const description = demo.querySelector('[data-description]');
const states = {
  confirm: {
    reply: '1 · Confirmar cita',
    status: 'Confirmada',
    color: 'confirmed',
    description: 'La cita queda confirmada. El horario sigue reservado.'
  },
  cancel: {
    reply: '2 · Cancelar cita',
    status: 'Cupo liberado',
    color: 'free',
    description: 'El horario vuelve a quedar disponible para ofrecerlo a alguien de la lista de espera.'
  },
  reset: {
    reply: '',
    status: 'Pendiente',
    color: 'pending',
    description: 'La cita sigue reservada mientras llega la respuesta.'
  }
};

for (const button of demo.querySelectorAll('[data-action]')) {
  button.addEventListener('click', () => {
    const next = states[button.dataset.action];
    reply.textContent = next.reply;
    reply.hidden = !next.reply;
    status.textContent = next.status;
    status.className = 'tag ' + next.color;
    description.textContent = next.description;
  });
}
