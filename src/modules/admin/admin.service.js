// src/modules/admin/admin.service.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const { env } = require('../../config/env');
const { AppError } = require('../../shared/errors');
const { AdminRepository } = require('./admin.repo');

/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */
function makeAdminService(prisma) {
    const repo = new AdminRepository(prisma);

    async function register({ phone, password, name, email }) {
        if (await repo.findByEmail(email)) {
            throw new AppError(400, 'email already registered');
        }

        const hash = await bcrypt.hash(password, 10);
        await repo.create({
            phone,
            passwordHash: hash,
            name,
            email,
            role: 'superadmin'
        });
    }

    async function requestLogin({ email, password }) {
        const user = await repo.findByEmail(email);
        if (!user) throw new AppError(401, 'Invalid credentials');

        const isValid = await bcrypt.compare(password, user.passwordHash);
        if (!isValid) throw new AppError(401, 'Invalid credentials');

        // Update lastLogin
        await repo.update(user.id, { lastLogin: new Date() });

        // Generate JWT token
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        return {
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                lastLogin: user.lastLogin
            }
        };
    }

    async function verifyOtp({ phone, otp }) {
        const user = await repo.findByPhone(phone);
        if (!user || user.role !== 'admin') {
            throw new AppError(400, 'Admin not found');
        }
        if (!user.otpHash || !user.otpExpiresAt || user.otpExpiresAt.getTime() < Date.now()) {
            throw new AppError(400, 'OTP expired');
        }
        const valid = await bcrypt.compare(otp, user.otpHash);
        if (!valid) throw new AppError(401, 'Incorrect OTP');

        await repo.update(user.id, { otpHash: null, otpExpiresAt: null });
        const token = jwt.sign({ sub: user.id, role: user.role }, env.JWT_SECRET, { expiresIn: '7d' });
        return { token, userId: user.id };
    }


    async function requestPasswordResetOtp({ phone }) {
        const user = await repo.findByPhone(phone);
        if (!user || user.role !== 'admin') {
            throw new AppError(400, 'Admin not found');
        }
        const otp = Math.floor(100000 + Math.random() * 900000).toString().slice(0, 6);
        const hash = await bcrypt.hash(otp, 10);
        const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
        await repo.setOtp(user.id, hash, expiresAt);
        console.log(`[DEBUG][ADMIN] Password reset OTP for ${phone}: ${otp}`);
        return { phone, expiresAt };
    }

    async function resetPasswordByOtp({ phone, otp, newPassword }) {
        const user = await repo.findByPhone(phone);
        if (!user || user.role !== 'admin') {
            throw new AppError(400, 'Admin not found');
        }
        if (!user.otpHash || !user.otpExpiresAt || user.otpExpiresAt.getTime() < Date.now()) {
            throw new AppError(400, 'OTP expired');
        }
        const valid = await bcrypt.compare(otp, user.otpHash);
        if (!valid) {
            throw new AppError(401, 'Incorrect OTP');
        }
        const passwordHash = await bcrypt.hash(newPassword, 10);
        await repo.update(user.id, {
            passwordHash,
            otpHash: null,
            otpExpiresAt: null
        });
    }

    async function getProfile(adminId) {
        const user = await repo.findById(adminId);
        if (!user || user.role !== 'admin') {
            throw new AppError(404, 'Admin not found');
        }
        return user;
    }

    async function updateProfile(adminId, payload) {
        const updated = await repo.update(adminId, payload);
        if (!updated || updated.role !== 'admin') {
            throw new AppError(404, 'Admin not found');
        }
        return updated;
    }

    async function updateAvatar(adminId, avatarUrl) {
        const updated = await repo.update(adminId, { avatarUrl });
        if (!updated || updated.role !== 'admin') {
            throw new AppError(404, 'Admin not found');
        }
        return { avatarUrl: updated.avatarUrl };
    }

    async function getAboutUs() {
        const fs = require('fs').promises;
        const path = require('path');
        const file = path.join(__dirname, '../../config/aboutUs.json');
        const raw = await fs.readFile(file, 'utf8');
        return JSON.parse(raw);
    }

    async function updateAboutUs(data) {
        const fs = require('fs').promises;
        const path = require('path');
        const file = path.join(__dirname, '../../config/aboutUs.json');
        await fs.writeFile(file, JSON.stringify(data, null, 2), 'utf8');
    }

    async function changePassword({ adminId, oldPassword, newPassword }) {
        const admin = await repo.findById(adminId);
        if (!admin) {
            throw new AppError(404, 'Admin not found');
        }

        const isMatch = await bcrypt.compare(oldPassword, admin.passwordHash);
        if (!isMatch) {
            throw new AppError(400, 'Old password is wrong');
        }

        const hash = await bcrypt.hash(newPassword, 10);
        await repo.updatePassword(adminId, hash);
    }

    async function listAdmins(page, limit) {
        return repo.listAdmins(page, limit);
    }

    async function addAdmin(data, actorId) {
        await this.checkRole(actorId);
        const existing = await repo.findByEmail(data.email);
        if (existing) {
            throw new Error("Admin with this email already exists");
        }

        const passwordHash = await bcrypt.hash(data.password, 10);

        return repo.create({
            email: data.email,
            phone: data.phone,
            passwordHash,
            name: data.name,
            avatarUrl: data.avatarUrl || "",
            role: data.role || "admin",
        }, actorId);
    }

    async function editAdmin(id, data, actorId) {
        await this.checkRole(actorId);
        const updateData = { ...data };

        if (data.password) {
            updateData.passwordHash = await bcrypt.hash(data.password, 10);
            delete updateData.password;
        }

        return repo.update(id, updateData, actorId);
    }

    async function deleteAdmin(id) {
        const admin = await repo.findById(id);
        if (!admin) {
            const err = new Error("Admin not found");
            err.status = 404;
            throw err;
        }

        if (admin.role === "superadmin") {
            const err = new Error("Cannot delete superadmin");
            err.status = 403;
            throw err;
        }

        return repo.softDelete(id);
    }

    async function checkRole(userId) {
        const currentUser = await repo.findById(userId);
        if (!currentUser) throw new Error("Unauthorized: user not found");

        if (!["superadmin", "admin"].includes(currentUser.role)) {
            throw new Error("Unauthorized: insufficient permissions");
        }

        return currentUser;
    }

    async function addRole(data) {
        if (!data.name) {
            throw new Error("Role name is required");
        }

        return repo.createRole({
            name: data.name,
            module: data.module || {},
        });
    }

    async function editRole(id, data) {
        const role = await repo.findById(id);
        if (!role) {
            throw new Error("Role not found");
        }

        return repo.updateRole(id, {
            name: data.name || role.name,
            module: data.module || role.module,
        });
    }

    async function listRoles() {
        return repo.findAllRoles();
    }


    return {
        register,
        requestLogin,
        verifyOtp,
        requestPasswordResetOtp,
        resetPasswordByOtp,
        getProfile,
        updateProfile,
        updateAvatar,
        getAboutUs,
        updateAboutUs,
        changePassword,
        addAdmin,
        editAdmin,
        checkRole,
        addRole,
        editRole,
        listRoles,
        listAdmins,
        deleteAdmin

    };
}

module.exports = { makeAdminService };
