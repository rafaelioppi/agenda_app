import React, { useEffect, useState } from 'react';

function AppointmentsList() {
  const [appointments, setAppointments] = useState([]);

  const fetchAppointments = async () => {
    const response = await fetch('/api/appointments');
    const data = await response.json();
    setAppointments(data);
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleDelete = async (id) => {
    const response = await fetch(`/api/appointments/${id}`, {
      method: 'DELETE',
    });
    if (response.ok) {
      alert('Agendamento excluído!');
      fetchAppointments(); // atualiza a lista
    } else {
      alert('Erro ao excluir agendamento');
    }
  };

  return (
    <div style={{ marginTop: '20px' }}>
      <h2>Agendamentos</h2>
      {appointments.length === 0 ? (
        <p>Nenhum agendamento encontrado.</p>
      ) : (
        <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Serviço</th>
              <th>Data</th>
              <th>Telefone</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appt) => (
              <tr key={appt._id}>
                <td>{appt.name}</td>
                <td>{appt.service}</td>
                <td>{new Date(appt.date).toLocaleDateString()}</td>
                <td>{appt.phone}</td>
                <td>
                  <button onClick={() => handleDelete(appt._id)}>Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AppointmentsList;
