// src/plugins/socket.js
const fp = require('fastify-plugin');
const { Server } = require('socket.io');

const loadConsultationNamespace = require('../sockets/consultation.ns');
const requestNamespace = require('../sockets/request');

module.exports = fp((fastify, opts, done) => {
  const io = new Server(fastify.server, {
    cors: { origin: true },
  });
  fastify.decorate('io', io);

  loadConsultationNamespace(io);

  requestNamespace(io, fastify);

  io.on('connection', (socket) => {
    fastify.log.info(`Socket ${socket.id} connected`);
    console.log('socket connected');
  });

  fastify.addHook('onClose', (instance, done) => {
    io.close();
    done();
  });

  done();
}, { name: 'socketio' });
