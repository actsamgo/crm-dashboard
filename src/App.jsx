// CRM 시스템 실행 가능한 Vercel 배포용 구조
import React from 'react';
import {
  Home, Users, CheckCircle
} from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import 'tailwindcss/tailwind.css';

const activityLogs = [
  { id: uuidv4(), user: 'admin', action: '고객 정보 수정', time: '2025-08-03 10:25' },
  { id: uuidv4(), user: 'kim', action: '상담 등록', time: '2025-08-03 09:48' },
  { id: uuidv4(), user: 'lee', action: 'PDF 다운로드', time: '2025-08-02 17:10' }
];

const alertLogs = [
  { id: uuidv4(), to: 'admin', message: '계약 갱신 안내 발송', time: '2025-08-03 09:00' },
  { id: uuidv4(), to: 'kim', message: '방문 일정 알림 발송', time: '2025-08-02 14:30' }
];

export default function App() {
  return (
    <div className="p-6 text-sm bg-gray-50 min-h-screen">
      <h1 className="text-lg font-bold mb-4">CRM 대시보드</h1>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white shadow p-4 rounded">
          <h4 className="flex items-center gap-2 font-semibold text-sm mb-2">
            <Home size={16}/> 시스템 요약
          </h4>
          <ul className="text-xs">
            <li>총 활동 로그: {activityLogs.length}건</li>
            <li>알림 발송 수: {alertLogs.length}건</li>
            <li>배포 준비 완료 ✅</li>
          </ul>
        </div>

        <div className="bg-white shadow p-4 rounded">
          <h4 className="flex items-center gap-2 font-semibold text-sm mb-2">
            <Users size={16}/> 최근 고객 활동
          </h4>
          <ul className="text-xs space-y-1">
            {activityLogs.map(log => (
              <li key={log.id}>{log.time} - {log.user}님이 {log.action}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 bg-white border p-4 rounded">
        <h4 className="flex items-center gap-2 text-sm font-semibold mb-2 text-green-700">
          <CheckCircle size={14}/> 런칭 전 최종 점검
        </h4>
        <ul className="list-disc list-inside text-xs space-y-1">
          <li>📌 고객 CRUD 정상 동작 확인</li>
          <li>📌 검색 및 필터 기능 점검</li>
          <li>📌 슬랙/푸시 알림 발송 테스트 완료</li>
          <li>📌 예약 리포트 및 챗봇 응답 확인</li>
          <li>📌 배포 환경 `.env` 구성 완료</li>
          <li>📌 GitHub + Vercel 연결 테스트</li>
        </ul>
      </div>
    </div>
  );
}
