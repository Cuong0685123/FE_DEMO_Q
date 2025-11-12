import type { FC } from "react";
import "../../admin/css/AdminPageDetail.css";

export interface GameDetail {
  unitName: string;
  games: Array<{
    name: string;
    description: string;
    totalQuestion: number;
    lastUpdated: string;
  }>;
}

interface Props {
  selectedClass: string;
  gameDetail: GameDetail;
}

const GameDetailUI: FC<Props> = ({ selectedClass, gameDetail }) => {
  return (
    <div className="wo-wrapper">
      <header className="wo-topbar">
        <div className="wo-title">Màn hình chi tiết game của 1 unit</div>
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
            <button className="nav-btn">Báo cáo tình hình học tập</button>

            <div className="wo-section-label">Tài khoản</div>
            <button className="nav-btn">Hồ sơ</button>
            <button className="nav-btn">Đăng xuất</button>
          </nav>
        </aside>

        <main className="wo-main">
          <div className="wo-controls">
            <select value={selectedClass} disabled>
              <option>{selectedClass}</option>
            </select>
          </div>

          <div className="game-detail-header">
            <h2>{gameDetail.unitName}</h2>
            <button className="add-game">TẠO GAME</button>
          </div>

          <div className="game-detail-content">
            <div className="detail-header">
              <div className="col">TÊN TRÒ CHƠI</div>
              <div className="col">TỔNG SỐ CÂU</div>
              <div className="col">NGÀY CHỈNH SỬA GẦN NHẤT</div>
              <div className="col"></div>
            </div>

            <div className="detail-list">
              {gameDetail.games.map((game, index) => (
                <div key={index} className="detail-item">
                  <div className="col">{game.name}</div>
                  <div className="col">{game.totalQuestion}</div>
                  <div className="col">{game.lastUpdated}</div>
                  <div className="col">
                    <button className="edit-btn" title="Chỉnh sửa">
                      ✎
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default GameDetailUI;