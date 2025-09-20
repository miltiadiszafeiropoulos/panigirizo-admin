import { httpService } from './HttpService'; // Axios instance
import { AppConstants } from '../../src/constants/AppConstants';

export const AuthHttpService = {
    // Register a new user
    async registerUser(userData) {
        try {
            const response = await httpService.post(`${AppConstants.GetRegisterUrl()}`, userData);
            return response;
        } catch (error) {
            console.error('Error during registration:', error);
            throw error; // Rethrow the error for caller handling
        }
    },

    // login a user
    async loginUser(userData) {
        try {
            const response = await httpService.post(`${AppConstants.GetLoginUrl()}`, userData);
            return response.data; // Return the response data
        } catch (error) {
            console.error('Error during login:', error);
            throw error; // Rethrow the error for caller handling
        }
    },

    // confirm the email - a user
    async confirmEmail(userData) {
        try {
            const response = await httpService.post(`${AppConstants.GetConfirmEmail()}`, userData);
            return response.data; // Return the response data
        } catch (error) {
            console.error('Error during confirmation email:', error);
            throw error; // Rethrow the error for caller handling
        }
    },

    // resend an email to the user 
    async resendEmail(userData) {
        try {
            const response = await httpService.get(AppConstants.GetResendEmail(), { params: userData });
            return response.data; // Return the response data
        } catch (error) {
            console.error('Error during resend email:', error);
            throw error; // Rethrow the error for caller handling
        }
    }, 

    // forgot password link
    async forgotPassword(userData) {
        try {
            const response = await httpService.post(`${AppConstants.GetForgotPassword()}`, userData);
            return response.data; // Return the response data
        } catch (error) {
            console.error('Error during forgot passowrd:', error);
            throw error; // Rethrow the error for caller handling
        }
    },

     // change the password - reset
     async resetPassword(userData) {
        try {
            const response = await httpService.post(`${AppConstants.GetResetPassword()}`, userData);
            return response.data; // Return the response data
        } catch (error) {
            console.error('Error during reset password:', error);
            throw error; // Rethrow the error for caller handling
        }
    },

    // change the password - reset
    async logOutUser() {
        try {
            const response = await httpService.post(`${AppConstants.GetLogOut()}`);
            return response.data; // Return the response data
        } catch (error) {
            console.error('Error during logout:', error);
            throw error; // Rethrow the error for caller handling
        }
    },
};
