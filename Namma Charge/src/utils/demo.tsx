/**
 * Demo Credentials for Testing
 * 
 * You can use these credentials to test the application:
 * 
 * User Account:
 * Email: demo@nammacharge.in
 * Password: demo123
 * 
 * Partner Account:
 * Email: partner@nammacharge.in
 * Password: partner123
 * 
 * To create these demo accounts, sign up through the UI.
 */

export const DEMO_CREDENTIALS = {
  user: {
    email: 'demo@nammacharge.in',
    password: 'demo123',
    name: 'Demo User',
    userType: 'user' as const
  },
  partner: {
    email: 'partner@nammacharge.in',
    password: 'partner123',
    name: 'Demo Partner',
    userType: 'partner' as const
  }
};
