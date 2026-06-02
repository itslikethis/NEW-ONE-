# 부서 자료 포털 템플릿

GitHub Pages로 배포할 수 있는 정적 웹사이트 샘플입니다.

## 구조

- `index.html` : 웹사이트 기본 화면
- `styles.css` : 디자인
- `data.js` : 자료 목록 데이터
- `script.js` : 검색, 필터, 카드 생성 기능

## 운영 원칙

1. 실제 파일은 Google Drive, SharePoint, OneDrive 등 회사 승인 저장소에 업로드합니다.
2. GitHub에는 민감한 파일을 직접 올리지 않습니다.
3. `data.js`의 `link` 항목에 회사 저장소 공유 링크를 넣습니다.
4. GitHub Pages를 켜면 웹사이트 주소가 생성됩니다.

## GitHub Pages 배포 요약

1. GitHub에서 새 repository 생성
2. 이 폴더의 파일 4개 업로드
3. repository의 Settings → Pages 이동
4. Source를 `Deploy from a branch`로 설정
5. Branch를 `main`, folder를 `/root`로 설정
6. Save 후 생성된 `github.io` 주소 접속

## 자료 추가 방법

`data.js`에서 아래 형식으로 항목을 추가합니다.

```js
{
  title: "자료 제목",
  category: "보고서",
  date: "2026-06-02",
  owner: "작성자 또는 담당팀",
  description: "자료 설명",
  link: "회사 저장소 공유 링크"
}
```

카테고리는 현재 다음 값을 권장합니다.

- 보고서
- 언론모니터링
- 시각자료
- 양식
- 참고링크
