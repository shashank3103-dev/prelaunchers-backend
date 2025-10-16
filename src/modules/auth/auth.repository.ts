import prisma from "../../utils/prisma";
import { User, Role } from "@prisma/client";

export const authRepository = {
  async findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { email } });
  },

  async createUser(email: string, password: string, role: Role): Promise<User> {
    return prisma.user.create({
      data: { email, password, role },
    });
  },

  async findById(id: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { id } });
  },
};