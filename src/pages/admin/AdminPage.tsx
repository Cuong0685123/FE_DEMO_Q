import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LearningPageUI } from "../../components/admin/ui/AdminPage";
import type { Unit } from "../../components/admin/ui/AdminPage";
import { getAllGradeLevels, type GradeLevelDTO } from "../../api/gradeLevel";
import { getLessonsByGrade, type LessonResponse } from "../../api/admin";

export default function LearningPageAdmin() {
  const navigate = useNavigate();
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedGradeId, setSelectedGradeId] = useState<number>(0);
  
  // Grade states
  const [gradeLevels, setGradeLevels] = useState<GradeLevelDTO[]>([]);
  const [loadingGrades, setLoadingGrades] = useState(false);
  const [gradeError, setGradeError] = useState<string | null>(null);

  // Lesson states
  const [lessons, setLessons] = useState<LessonResponse[]>([]);
  const [loadingLessons, setLoadingLessons] = useState(false);
  const [lessonError, setLessonError] = useState<string | null>(null);

  // Transform lessons to units for UI
  const units: Unit[] = lessons.map(lesson => ({
    id: lesson.id,
    title: `${lesson.unitName}: ${lesson.lessonName}`,
    vocabGames: [], // Sẽ cập nhật sau khi có API game
    sentenceGames: [] // Sẽ cập nhật sau khi có API game
  }));

  // Load grade levels on mount
  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoadingGrades(true);
      setGradeError(null);
      try {
        const list = await getAllGradeLevels();
        if (!mounted) return;
        setGradeLevels(list.sort((a, b) => a.orderIndex - b.orderIndex));
        if (list.length > 0) {
          const firstGrade = list[0];
          setSelectedClass(firstGrade.gradeName);
          setSelectedGradeId(firstGrade.id);
        }
      } catch (err: any) {
        if (!mounted) return;
        setGradeError(err?.message ?? "Lỗi khi tải danh sách lớp");
        console.error(err);
      } finally {
        if (mounted) setLoadingGrades(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, []);

  // Load lessons when grade changes
  useEffect(() => {
    if (!selectedGradeId) return;

    let mounted = true;
    const loadLessons = async () => {
      setLoadingLessons(true);
      setLessonError(null);
      try {
        const lessonList = await getLessonsByGrade(selectedGradeId);
        if (!mounted) return;
        setLessons(lessonList);
      } catch (err: any) {
        if (!mounted) return;
        setLessonError(err?.message ?? "Lỗi khi tải danh sách bài học");
        console.error(err);
      } finally {
        if (mounted) setLoadingLessons(false);
      }
    };

    loadLessons();
    return () => { mounted = false; };
  }, [selectedGradeId]);

  const handleClassChange = (className: string) => {
    console.log("Changing to class:", className); // Debug log
    const selectedGrade = gradeLevels.find(grade => grade.gradeName === className);
    if (selectedGrade) {
      console.log("Found grade:", selectedGrade); // Debug log
      setSelectedClass(className);
      setSelectedGradeId(selectedGrade.id);
    }
  };

  const handleViewDetail = (unitId: number) => {
    navigate(`/admin/game-detail/${unitId}`);
  };

  const handleGameClick = (unitId: number, gameKey: string) => {
    console.log("game click", unitId, gameKey);
  };

  return (
    <LearningPageUI
      selectedClass={selectedClass}
      onClassChange={handleClassChange} // Use the new handler
      units={units}
      onViewDetail={handleViewDetail}
      onGameClick={handleGameClick}
      gradeLevels={gradeLevels}
      loadingGrades={loadingGrades}
      gradeError={gradeError}
      loadingLessons={loadingLessons}
      lessonError={lessonError}
    />
  );
}