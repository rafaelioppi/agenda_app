import React, { useState } from 'react';

function Booking() {
  const [form, setForm] = useState({ name: '', service: '', date: '', phone: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch('/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (response.ok) {
      alert('Agendamento criado com sucesso!');
      setForm({ name: '', service: '', date: '', phone: '' });
    } else {
      alert('Erro ao criar agendamento');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px' }}>
      <input
        placeholder="Nome"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
        required
      />
      <input
        placeholder="Serviço"
        value={form.service}
        onChange={e => setForm({ ...form, service: e.target.value })}
        required
      />
      <input
        type="date"
        value={form.date}
        onChange={e => setForm({ ...form, date: e.target.value })}
        required
      />
      <input
        placeholder="Telefone"
        value={form.phone}
        onChange={e => setForm({ ...form, phone: e.target.value })}
        required
      />
      <button type="submit">Agendar</button>
    </form>
  );
}

export default Booking;
