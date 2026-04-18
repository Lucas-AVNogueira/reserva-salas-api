# User Stories — Sistema de Agendamento de Salas de Reunião

---

## US-01 — Reservar uma sala de reunião

**Como** funcionário da empresa,  
**Quero** reservar uma sala de reunião para o meu time em um horário específico,  
**Para que** possamos realizar nossas reuniões sem conflito com outros times.

### Contexto
A empresa possui múltiplos times que disputam o uso das salas de reunião. Atualmente não há controle sobre quem está usando qual sala, gerando conflitos de agendamento. A solução deve ser acessível apenas por funcionários autenticados e exposta via API de uso interno.

### Critérios de Aceite
- [ ] O funcionário deve estar autenticado para realizar uma reserva.
- [ ] Deve ser possível informar: sala desejada, data, horário de início e horário de término.
- [ ] O sistema deve validar se a sala já está reservada no período solicitado.
- [ ] Caso a sala esteja ocupada, o sistema deve retornar erro informando o conflito.
- [ ] Uma reserva criada com sucesso deve retornar os dados do agendamento (id, sala, responsável, início e fim).
- [ ] Não deve ser possível criar reservas com horário de início igual ou posterior ao horário de término.
- [ ] Não deve ser possível criar reservas no passado.

---

## US-02 — Consultar disponibilidade de salas

**Como** funcionário da empresa,  
**Quero** consultar quais salas estão disponíveis em um determinado horário,  
**Para que** eu possa escolher uma sala livre antes de tentar reservá-la.

### Contexto
Antes de realizar uma reserva, o funcionário precisa saber quais salas estão livres para evitar tentativas com conflito.

### Critérios de Aceite
- [ ] O funcionário deve estar autenticado para consultar disponibilidade.
- [ ] Deve ser possível filtrar por data e intervalo de horário.
- [ ] O sistema deve retornar a lista de salas disponíveis no período informado.
- [ ] O sistema deve retornar a lista de salas ocupadas com o horário reservado e o time responsável.
- [ ] A consulta deve considerar apenas reservas ativas (não canceladas).

---

## US-03 — Cancelar uma reserva

**Como** funcionário responsável por uma reserva,  
**Quero** cancelar um agendamento que fiz,  
**Para que** a sala fique disponível para outros times.

### Contexto
Reuniões podem ser canceladas ou adiadas. É necessário liberar a sala para que outros times possam utilizá-la.

### Critérios de Aceite
- [ ] Apenas o funcionário que criou a reserva pode cancelá-la.
- [ ] O funcionário deve estar autenticado para realizar o cancelamento.
- [ ] Ao cancelar, a sala deve ficar imediatamente disponível para novos agendamentos.
- [ ] Não deve ser possível cancelar uma reserva que já tenha ocorrido (data/hora no passado).
- [ ] O sistema deve retornar confirmação do cancelamento com o id da reserva.

---

## US-04 — Autenticar como funcionário

**Como** funcionário da empresa,  
**Quero** me autenticar na aplicação com minhas credenciais,  
**Para que** eu possa acessar as funcionalidades de agendamento de forma segura.

### Contexto
A aplicação deve ser acessível somente por funcionários. Usuários externos não devem ter acesso a nenhuma funcionalidade da API.

### Critérios de Aceite
- [ ] O sistema deve aceitar autenticação via e-mail e senha.
- [ ] Credenciais inválidas devem retornar erro de autenticação (não expor qual campo está errado).
- [ ] Após autenticação bem-sucedida, o sistema deve retornar um token de acesso (ex: JWT).
- [ ] O token deve ter prazo de expiração definido.
- [ ] Requisições sem token válido devem ser rejeitadas com status 401.
- [ ] Não deve ser possível criar conta pela API pública — o cadastro de funcionários é feito internamente.
