# Kiro 한글 가이드 프로젝트

## 프로젝트 개요

Kiro.dev 공식 문서의 한글 번역 프로젝트 (약 92개 페이지 완료)

## 현재 상태

✅ **번역 완료** (2026-02-11)
- 모든 계획된 카테고리 번역 완료
- GitHub Pages 배포 완료: https://youngwjung.github.io/kiro-guide-kr/

## 중요 문서

작업을 이어서 할 때는 다음 문서를 참고하세요:

1. **WORK_SUMMARY.md** - 상세한 작업 내역 및 다음 작업 가이드
2. **README.md** - 프로젝트 개요 및 사용 방법

## 다음 작업 (우선순위별)

### 우선순위 높음
1. 이미지 파일 확인 및 다운로드 (`assets/images/` 디렉토리)
2. 링크 검증 (내부/외부 링크)

### 우선순위 중간
3. 번역 품질 검토
4. 오타 및 문법 오류 수정

### 우선순위 낮음
5. 원본 문서 업데이트 모니터링
6. 검색 기능 최적화

## 프로젝트 구조

```
docs/          # 번역된 한글 문서 (약 92개)
docs-en/       # 영문 원본 (참고용)
assets/        # 미디어 파일
scripts/       # 자동화 스크립트
mkdocs.yml     # MkDocs Material 설정
```

## 유용한 명령어

```bash
# 로컬 미리보기
mkdocs serve

# MkDocs 설정 재생성
node scripts/generate-mkdocs-config.js

# GitHub Pages 배포
mkdocs gh-deploy
```

## 번역 원칙

1. 정확성: 원문의 의미를 정확히 전달
2. 자연스러움: 한국어 독자가 이해하기 쉽게
3. 용어 일관성: 동일한 용어는 전체 문서에서 일관되게
4. 코드 보존: 코드 블록, URL은 절대 변경하지 않음
5. 존댓말: "~합니다" 체 사용

## 주요 용어

- Agent → 에이전트
- Hook → 훅
- Spec → 사양(spec)
- Power → 파워
- MCP → MCP (번역 안 함)

---

**작업 재개 시**: "WORK_SUMMARY.md 읽고 다음 작업 알려줘"
