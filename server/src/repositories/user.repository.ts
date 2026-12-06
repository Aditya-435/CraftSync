import { User, type IUser } from '../models/User';

export type NewUser = Pick<IUser, 'name' | 'email' | 'password' | 'role'>;

export const userRepository = {
  create(data: NewUser) {
    return User.create(data);
  },

  findById(id: string) {
    return User.findById(id);
  },

  findByEmail(email: string) {
    return User.findOne({ email });
  },

  findByEmailWithPassword(email: string) {
    return User.findOne({ email }).select('+password');
  },
};
