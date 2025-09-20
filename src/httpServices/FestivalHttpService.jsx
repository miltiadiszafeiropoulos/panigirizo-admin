import { httpService } from "./HttpService";
import { AppConstants } from "../constants/AppConstants";

export const FestivalHttpService = {

  async getFestivals() {
    try {
      // const response = await httpService.get(`${AppConstants.GetFestivals()}`);
      const response = await httpService.get(`/festivals`); //for ngrok test
      return response.data;
    } catch (error) {
      console.error("Error during loading festivals:", error);
      throw error;
    }
  },

  // async getFestivalById(id) {
  //   try {
  //     const response = await httpService.get(`${AppConstants.GetFestivalById()}?id=${id}`);
  //     return response.data;
  //   } catch (error) {
  //     console.error("Error during loading festival by id:", error);
  //     throw error;
  //   }
  // },
async getFestivalById(id) {
  try {
    const response = await httpService.get(`/festivals/${id}`);
    return response.data; // single object
  } catch (error) {
    console.error("Error loading festival by id:", error);
    throw error;
  }
},



  async createFestival(formdata) {
    try {
    // const response = await httpService.post(`${AppConstants.GetCreateFestival()}`, formdata);
    const response = await httpService.post(`/CreateFestival`, formdata);
      return response.data;
    } catch (error) {
      console.error("Error during create festival:", error);
      throw error;
    }
  },
}