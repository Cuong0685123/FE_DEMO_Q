import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import type { GamesOfLessonRes } from "../../type/gameAdmin";
import { getGamesDetailByLesson } from "../../api/gameAdmin";
import GameDetailUI, { type GameDetail } from "../../components/admin/ui/AdminPageDetail";
export default function LearningPageDetail() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const [gameDetailApi, setGameDetailApi] = useState<GamesOfLessonRes | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!lessonId || isNaN(Number(lessonId))) {
      setError("Invalid lesson ID");
      return;
    }

    let mounted = true;
    const loadGameDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getGamesDetailByLesson(Number(lessonId));
        if (!mounted) return;
        setGameDetailApi(data);
      } catch (err: any) {
        if (!mounted) return;
        setError(err?.message ?? "Lỗi khi tải thông tin game");
        console.error("Game detail error:", err);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadGameDetail();
    return () => { mounted = false; };
  }, [lessonId]);

  if (loading) return <div className="loading-state">Đang tải thông tin game...</div>;
  if (error) return (
    <div className="error-state">
      <p>{error}</p>
      <button onClick={() => navigate(-1)}>Quay lại</button>
    </div>
  );
  if (!gameDetailApi) return null;

  // Map API model to UI props
  const uiData: GameDetail = {
    unitName: `${gameDetailApi.unitName} : ${gameDetailApi.lessonName}`,
    games: gameDetailApi.games.map(g => ({
      name: g.gameType,
      description: g.title ?? "",
      totalQuestion: g.totalQuestion,
      lastUpdated: new Date(g.updatedDate).toLocaleDateString('vi-VN')
    }))
  };
  const selectedClass = "null";
  return <GameDetailUI selectedClass={selectedClass} gameDetail={uiData} />;
}