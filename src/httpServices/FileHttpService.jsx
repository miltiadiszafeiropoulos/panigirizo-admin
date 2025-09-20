// import { httpService } from './HttpService';
// import { AppConstants } from '../constants/AppConstants';

// export const FileHttpService = {

//     async uploadFile(formData, config = {}) {
//         try {
//           const response = await httpService.post(
//             AppConstants.GetUploadFile(),
//             formData,
//             {
//               headers: { 'Content-Type': 'multipart/form-data' },
//               ...config,
//             }
//           );
//           return response.data;
//         } catch (error) {
//           console.error('Error uploading file:', error);
//           throw error;
//         }
//     },
      
//     async getFiles(start, end) {
//         try {
//         // Pass query parameters as `params` in axios config
//         const response = await httpService.post(`${AppConstants.GetAllFiles()}?start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}`);
//         return response.data;
//         } catch (error) {
//         console.error('Error retrieving files:', error);
//         throw error;
//         }
//     },

//     async getFilesByType( type, start, end) {
//       try {
//       // Pass query parameters as `params` in axios config
//       const response = await httpService.post(`${AppConstants.GetAllFilesByType()}?type=${encodeURIComponent(type)}&start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}`);
//       return response.data;
//       } catch (error) {
//       console.error('Error retrieving files:', error);
//       throw error;
//       }
//   },


//     async deleteFile(FileId) {
//         try {
//             const response = await httpService.post(`${AppConstants.GetDeleteFile()}?id=${encodeURIComponent(FileId)}`);
//             return response.data;
//         } catch (error) {
//             console.error('Error delete product file:', error);
//             throw error;
//         }
//     },

//   }




import { httpService } from './HttpService';
import { AppConstants } from '../constants/AppConstants';

export const FileHttpService = {

  async uploadFile(formData, config = {}) {
    try {
      const response = await httpService.post(
        AppConstants.GetUploadFile(),
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
          ...config,
        }
      );
      return response.data;
    } catch (error) {
      console.error('Error uploading file:', error);
      throw error;
    }
  },

  async getFiles(start, end) {
    try {
      const response = await httpService.get(
        `${AppConstants.GetAllFiles()}?start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}`
      );
      return response.data;
    } catch (error) {
      console.error('Error retrieving files:', error);
      throw error;
    }
  },

  async getFilesByType(type, start, end) {
    try {
      const response = await httpService.get(
        `${AppConstants.GetAllFilesByType()}?type=${encodeURIComponent(type)}&start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}`
      );
      return response.data;
    } catch (error) {
      console.error('Error retrieving files:', error);
      throw error;
    }
  },

  async deleteFile(FileId) {
    try {
      const response = await httpService.post(
        `${AppConstants.GetDeleteFile()}?id=${encodeURIComponent(FileId)}`
      );
      return response.data;
    } catch (error) {
      console.error('Error delete product file:', error);
      throw error;
    }
  },
};
