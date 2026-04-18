export const funcionarios = [
  { id: 1, nome: 'Ana Silva',   email: 'ana@empresa.com',   senha: 'senha123', time: 'Time Alpha' },
  { id: 2, nome: 'Bruno Costa', email: 'bruno@empresa.com', senha: 'senha456', time: 'Time Beta'  },
];

export const salas = [
  { id: 1, nome: 'Sala Alpha', capacidade: 8  },
  { id: 2, nome: 'Sala Beta',  capacidade: 4  },
  { id: 3, nome: 'Sala Gamma', capacidade: 12 },
];

export const reservas = [];

let nextReservaId = 1;

export function incrementId() {
  return nextReservaId++;
}

export function resetStore() {
  reservas.length = 0;
  nextReservaId = 1;
}
