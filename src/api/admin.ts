import axiosClient from "./axiosClient";

// Types map với BE model
export interface LessonResponse {
  id: number;
  unitName: string;
  lessonName: string; 
  orderIndex: number;
  active: boolean;
  createdAt: string; // LocalDateTime -> string
  updatedAt: string;
  deletedAt?: string | null;
  mascot?: string;
  gradeLevel: {
    id: number;
    gradeName: string;
    // các fields khác của gradeLevel nếu cần
  };
}

// Function calls
export async function getLessonsByGrade(gradeId: number): Promise<LessonResponse[]> {
  try {
    const res = await axiosClient.get<LessonResponse[]>(
      "/api/learn/lessons/by-grade",
      { params: { gradeId } }
    );

    // Sort theo orderIndex như BE
    return res.data.sort((a, b) => a.orderIndex - b.orderIndex);

  } catch (error: any) {
    let message = "Không lấy được danh sách bài học";
    if (error.response?.data?.message) {
      message = error.response.data.message;
    } else if (error.response?.data?.error) {
      message = error.response.data.error;
    }
    throw new Error(message);
  }
}

export async function getLessonDetail(lessonId: number): Promise<LessonResponse> {
  try {
    const res = await axiosClient.get<LessonResponse>(
      `/api/learn/lessons/${lessonId}`
    );
    return res.data;
  } catch (error: any) {
    let message = "Không lấy được thông tin bài học";
    if (error.response?.data?.message) {
      message = error.response.data.message;
    } else if (error.response?.data?.error) {
      message = error.response.data.error;
    }
    throw new Error(message);
  }
}

// Hàm update lesson (dùng trong admin)
export async function updateLesson(
  lessonId: number,
  data: {
    unitName?: string;
    lessonName?: string;
    orderIndex?: number;
    active?: boolean;
    mascot?: string;
  }
): Promise<LessonResponse> {
  try {
    const res = await axiosClient.patch<LessonResponse>(
      `/api/learn/lessons/${lessonId}`,
      data
    );
    return res.data;
  } catch (error: any) {
    let message = "Không thể cập nhật bài học";
    if (error.response?.data?.message) {
      message = error.response.data.message;
    } else if (error.response?.data?.error) {
      message = error.response.data.error;
    }
    throw new Error(message);
  }
}

// Thêm lesson mới (dùng trong admin)
export async function createLesson(data: {
  unitName: string;
  lessonName: string;
  orderIndex: number;
  gradeLevelId: number;
  active?: boolean;
  mascot?: string;
}): Promise<LessonResponse> {
  try {
    const res = await axiosClient.post<LessonResponse>(
      "/api/learn/lessons",
      data
    );
    return res.data;
  } catch (error: any) {
    let message = "Không thể tạo bài học mới";
    if (error.response?.data?.message) {
      message = error.response.data.message;
    } else if (error.response?.data?.error) {
      message = error.response.data.error;
    }
    throw new Error(message);
  }
}