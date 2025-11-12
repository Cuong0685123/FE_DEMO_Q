import axiosClient from "../api/axiosClient";
import type { GamesOfLessonRes } from "../type/gameAdmin";

export async function getGamesDetailByLesson(lessonId: number): Promise<GamesOfLessonRes> {
  try {
    // Add debug logging
    console.log('Calling game details API with lessonId:', lessonId);
    console.log('Base URL:', axiosClient.defaults.baseURL);
    
    const res = await axiosClient.get<GamesOfLessonRes>(
      // Updated path to match BE controller endpoint
      `/api/games/details-games-of-lesson/${lessonId}`,
      {
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      }
    );

    console.log('API Response:', res.data);
    return res.data;

  } catch (error: any) {
    // Enhanced error logging
    console.error('Game detail fetch error:', {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
      details: error.response?.data?.details
    });

    // More specific error messages based on response
    if (error.response?.status === 500) {
      console.error('Full error details:', error.response?.data);
      throw new Error(
        error.response?.data?.message || 
        error.response?.data?.error || 
        "Lỗi server khi tải thông tin game"
      );
    }

    throw new Error(
      error.response?.data?.message || 
      "Không thể tải thông tin game. Vui lòng thử lại sau."
    );
  }
}