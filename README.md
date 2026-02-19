# Agent Queue MVP

Next.js + Supabase 기반 개인 작업 정리 도구 MVP입니다.

## 기능
- 텍스트 붙여넣기 후 작업 등록
- OpenAI를 통한 title/category 자동 생성 (키 없으면 휴리스틱)
- Pending / Done 큐 조회
- Done 상태 변경

## 실행
```bash
npm install
npm run dev
```

## 환경변수
```bash
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4o-mini
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
```

Supabase를 설정하지 않으면 메모리 스토어로 동작합니다.
