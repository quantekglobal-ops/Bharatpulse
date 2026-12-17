import type { User } from '@/interfaces/user'

const at = (date: string) => `${date}T09:00:00.000Z`

/** Sample users, until the API exists. The addresses are on example.com, which receives no mail. */
export const seedUsers: User[] = [
  { id: 'u1', name: 'Ravi Kumar', email: 'ravi.kumar@example.com', phone: '9848011201', role: 'superadmin', status: 'active', createdAt: at('2026-06-02'), updatedAt: at('2026-06-02') },
  { id: 'u2', name: 'Lakshmi Reddy', email: 'lakshmi.reddy@example.com', phone: '9989022302', role: 'superadmin', status: 'active', createdAt: at('2026-07-14'), updatedAt: at('2026-07-14') },
  { id: 'u3', name: 'Arjun Sharma', email: 'arjun.sharma@example.com', phone: '9000033403', role: 'superadmin', status: 'active', createdAt: at('2026-08-21'), updatedAt: at('2026-08-21') },
  { id: 'u4', name: 'Priya Nair', email: 'priya.nair@example.com', phone: '9440044504', role: 'superadmin', status: 'active', createdAt: at('2026-09-03'), updatedAt: at('2026-09-03') },
  { id: 'u5', name: 'Mohammed Irfan', email: 'irfan.m@example.com', phone: '9701055605', role: 'superadmin', status: 'inactive', createdAt: at('2026-09-19'), updatedAt: at('2026-10-30') },
  { id: 'u6', name: 'Sneha Patil', email: 'sneha.patil@example.com', phone: '9822066706', role: 'superadmin', status: 'active', createdAt: at('2026-10-05'), updatedAt: at('2026-10-05') },
  { id: 'u7', name: 'Karthik Iyer', email: 'karthik.iyer@example.com', phone: '9840077807', role: 'superadmin', status: 'active', createdAt: at('2026-10-28'), updatedAt: at('2026-10-28') },
  { id: 'u8', name: 'Ananya Das', email: 'ananya.das@example.com', phone: '9830088908', role: 'superadmin', status: 'active', createdAt: at('2026-11-11'), updatedAt: at('2026-11-11') },
  { id: 'u9', name: 'Vikram Singh', email: 'vikram.singh@example.com', phone: '9811099009', role: 'superadmin', status: 'inactive', createdAt: at('2026-11-20'), updatedAt: at('2026-12-02') },
  { id: 'u10', name: 'Meena Joshi', email: 'meena.joshi@example.com', phone: '9825010110', role: 'superadmin', status: 'active', createdAt: at('2026-12-01'), updatedAt: at('2026-12-01') },
]
