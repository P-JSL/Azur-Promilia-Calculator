# Azur-Promilia-Calculator

아주르 프로밀리아 1.0 피해 계산기. 정적 HTML/JS, 서버 불필요.

## 배포
이 폴더의 파일과 `.github/workflows/pages.yml`을 main 브랜치 루트에 커밋한 후 저장소 Settings → Pages → Build and deployment → Source: GitHub Actions를 선택한다. Actions → Deploy calculator → Run workflow. 배포 성공 후 `https://p-jsl.github.io/Azur-Promilia-Calculator/`에서 접근한다. 실제 배포 여부는 확인되지 않았다.

## 사용 및 제한
- 추천 편성 7종(딜러 5명), 영자/키보 및 확인된 Lv.45 장비 +0 명칭을 표시한다. 장비 수치를 자동 적용하지 않으므로 게임 표시 능력치를 직접 입력한다.
- 70레벨, 스킬 1레벨, 적 방어 1000, 30초는 편집 가능한 가정이며 게임의 확정 평균이 아니다. 반복 횟수와 각인 소비는 가정이다.
- 누락 계수/지원 캐릭터 능력치는 빈칸으로 표시하며 전체 파티 피해가 아니라 부분 피해를 출력한다.
- 캐릭터별 버프, 키보, 각인 및 파괴 타이밍은 자동 추적하지 않는다. 속성, 공격 전용 피해, 기타 배율, 파괴 여부는 직접 지정한다. 스킬 레벨별 10% 증가식은 반올림 오차 가능. 샬레 궁극은 공개 표를 사용한다.
- 사용자 제공 피해 공식(일반/초월, 방어, 관통, 치명, 파괴, 공격력 단계) 기준. 합산 다단 피해는 개별 타격 반올림 미적용. HP/보호막 미처리.

## 출처
- https://arca.live/b/azurpromilia/190852146?mode=best&p=1 (사용자 제공 본문)
- https://www.gameple.co.kr/news/articleView.html?idxno=217102 (2026-11-30 조합 및 사이클)
- https://promi.gg/characters/ (스킬 표)
- https://metahub.wiki/azurpromilia/ (확인된 추천 장비)

## 검증
`node test.js`, `node --check app.js`, `node --check data.js`, `node --check engine.js`.
