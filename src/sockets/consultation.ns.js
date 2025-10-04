// src/sockets/consultation.ns.js
module.exports = function loadConsultationNamespace(io) {
  const nsp = io.of('/consultation');

  nsp.on('connection', (socket) => {
   

    socket.on('disconnect', () => {
        //
    });
  });
};
