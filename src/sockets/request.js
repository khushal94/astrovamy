
const { sendRequestAcceptedNotification } = require('../config/notification/user');
const { QueueRepository } = require('../modules/common/queue/queue.repo');

module.exports = function loadRequestNamespace(io, fastify) {
    const nsp = io.of('/request');
    nsp.on('connection', (socket) => {
        console.log('New client connected', socket.id);
        const requestRepo = new QueueRepository(fastify.prisma);
        // User or astrologer joins a queue room
        socket.on('joinQueue', async ({ queueId, role, userId }) => {
            const room = `queue-${queueId}`;
            socket.join(room);

            console.log(`Socket ${socket.id} (${role}) joined ${room}`);

            // Optional: notify others in the room
            socket.to(room).emit('userJoined', {
                userId,
                role,
                message: `${role} joined queue ${queueId}`,
            });
        });

        // Astrologer accepts a queue request
        socket.on('acceptQueue', async ({ queueId, astrologerId }) => {
            try {
                // Update DB to mark request accepted
                const updatedQueue = await requestRepo.updateStatus(queueId, 'accepted');

                console.log(updatedQueue, 'updatedQueue');

                const room = `queue-${queueId}`;

                // Notify user(s) in this queue room
                io.to(room).emit('queueAccepted', {
                    queueId,
                    astrologerId,
                    message: 'Your request has been accepted',
                });

                sendRequestAcceptedNotification(fastify.prisma, { queueId });

                console.log(`Queue ${queueId} accepted by astrologer ${astrologerId}`);
            } catch (err) {
                console.error('Error accepting queue:', err);
                socket.emit('error', { message: 'Failed to accept queue' });
            }
        });

        socket.on('disconnect', () => {
            console.log('Client disconnected', socket.id);
        });
    });
};
