// ...existing code...
import type { FC } from "react";
import type { GradeLevelDTO } from "../../../api/gradeLevel"; // type-only import
import "../../admin/css/AdminPage.css";
export type Unit = {
  id: number;
  title: string;
  vocabGames: string[];
  sentenceGames: string[];
};

interface Props {
  selectedClass: string;
  onClassChange: (next: string) => void;
  units: Unit[];
  onViewDetail: (unitId: number) => void;
  onGameClick: (unitId: number, gameKey: string) => void;
  gradeLevels?: GradeLevelDTO[];   // new prop
  loadingGrades?: boolean;
  gradeError?: string | null;
  loadingLessons: boolean;
  lessonError: string | null;
}

export const LearningPageUI: FC<Props> = ({
  selectedClass,
  onClassChange,
  units,
  onViewDetail,
  onGameClick,
  gradeLevels = [],
  loadingGrades = false,
  gradeError = null,
  loadingLessons,
  lessonError
}) => {
  return (
    <div className="wo-wrapper">
      <header className="wo-topbar">
        <div className="wo-title">Màn hình quản lý Game</div>
        <div className="wo-admin">ADMIN 1 <span className="wo-avatar" /></div>
      </header>

      <div className="wo-body">
        <aside className="wo-sidebar">
          <div className="wo-brand">WISEOWL ENGLISH</div>

          <nav className="wo-nav">
            <div className="wo-section-label">Quản lý nội dung học</div>

            <button className="nav-btn">Bài học (Lesson)</button>
            <button className="nav-btn active">Ôn tập (Game)</button>
            <button className="nav-btn">Kiểm tra (Test)</button>

            <div className="wo-section-label">Thống kê và Báo cáo</div>
            <button className="nav-btn">Thống kê tương tác người dùng</button>
            <button className="nav-btn active">Báo cáo tình hình học tập</button>

            <div className="wo-section-label">Tài khoản</div>
            <button className="nav-btn active">Hồ sơ</button>
            <button className="nav-btn">Đăng xuất</button>
          </nav>
        </aside>

        <main className="wo-main">
          <div className="wo-controls">
            {loadingGrades ? (
              <select disabled>
                <option>Đang tải...</option>
              </select>
            ) : gradeError ? (
              <select disabled>
                <option>{gradeError}</option>
              </select>
            ) : gradeLevels.length > 0 ? (
              <select value={selectedClass} onChange={(e) => onClassChange(e.target.value)}>
                {gradeLevels.map((g) => (
                  <option key={g.id} value={g.gradeName}>{g.gradeName}</option>
                ))}
              </select>
            ) : (
              <select value={selectedClass} onChange={(e) => onClassChange(e.target.value)}>
                <option>Lớp 1</option>
                <option>Lớp 2</option>
              </select>
            )}
          </div>

          <div className="wo-list-header">
            <div className="col col-unit">UNIT</div>
            <div className="col col-vocab">ÔN TỪ VỰNG</div>
            <div className="col col-sent">ÔN CÂU</div>
            <div className="col col-action" />
          </div>

          <div className="wo-units">
            {units.map((u) => (
              <div key={u.id} className="wo-unit-card" data-unit-id={u.id}>
                <div className="unit-left">
                  <div className="unit-title">{u.title}</div>
                </div>

                <div className="unit-mid">
                  {u.vocabGames.length > 0 ? (
                    <div className="games-group">
                      {u.vocabGames.map((g) => (
                        <button key={g} className="game-badge" onClick={() => onGameClick(u.id, g)}>
                          {g}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="no-games">Chưa có game nào</div>
                  )}
                </div>

                <div className="unit-sentences">
                  {u.sentenceGames.length > 0 ? (
                    <div className="games-group">
                      {u.sentenceGames.map((g) => (
                        <button key={g} className="game-badge small" onClick={() => onGameClick(u.id, g)}>
                          {g}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="no-games small">Chưa có game nào</div>
                  )}
                </div>

                <div className="unit-right">
                  <button className="view-detail" onClick={() => onViewDetail(u.id)}>Xem chi tiết</button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};
// ...existing code...