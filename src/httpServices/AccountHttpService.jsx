import { httpService } from './HttpService'; // Axios instance
import { AppConstants } from '../../src/constants/AppConstants';

export const AccountHttpService = {
    // Get user info
    async accountInfo() {
        try {
            const response = await httpService.get(`${AppConstants.GetAccountInfo()}`);
            return response.data; // Return the response data
        } catch (error) {
            console.error('Error during get info:', error);
            throw error; // Rethrow the error for caller handling
        }
    },
}