# 업체 쪽 글꼴 (bamnat.app/pro/ 업체 쪽이 쓰는 공개 글꼴의 고친 판)

bamnat.app의 업체 쪽은 업체가 고른 글꼴(부드러운 명조, 둥근 고딕, 굵은 고딕, 붓글씨, 손글씨)로 그려요. 기기에 없는 일이 많은 글꼴이라 자주 쓰는 글자만 담은 작은 글꼴을 여기에 두고, bamnat.app이 이 파일을 받아 같은 주소(`/pro/_font/<판>/<파일>`)에서 내줘요. 방문자의 브라우저가 바깥 글꼴 서비스에 요청하지 않게 하려는 것이에요.

- 폴더: `26468344/` (담는 글자 목록이 바뀌면 판 번호가 바뀌어 새 폴더가 생겨요). bamnat.app은 파일의 sha256이 서버에 적힌 값과 같을 때만 내줘요.
- `26468344/manifest.json`: 파일마다 원본 파일, 굵기, 크기, sha256, 출처.
- `26468344/licenses/<id>.txt`: 그 글꼴의 라이선스 원문(저작권 줄 포함). 글꼴 파일 안의 저작권(name 0)·라이선스(name 13·14) 칸도 그대로 두었어요.

## 무엇을 바꿨나요 (고친 판)

`26468344/`의 다섯 파일 모두 [google/fonts](https://github.com/google/fonts) 커밋 `c30b221beb0c1da59d563feb91ec8656a1fa972a`의 원본에서 같은 방법으로 만들었어요(같은 원본과 글자면 같은 파일이 나와요).

1. 글자를 KS X 1001 한글 2,350자, 한글 낱자(ㄱ~ㅣ), 인쇄 가능한 ASCII, 자주 쓰는 문장 부호·기호(모두 2,559자)만 남기고 힌팅을 뺐어요. 여기 없는 글자는 브라우저가 기기 글꼴로 그 글자만 그려요.
2. 이름을 `BN Page <번호>`로 바꿨어요(name 1·3·4·6). SIL OFL 1.1에서 글자를 빼는 것은 고친 판이라([OFL-FAQ 1.1-update8](https://openfontlicense.org/ofl-faq/) 2.5·2.6, OFL 3항) 원래 이름과 겹치지 않게 번호만 썼어요(다섯 글꼴 모두 예약 글꼴 이름(RFN)은 없어요).
3. 고쳤다는 글을 파일 안 설명 칸(name 10)에 적었어요: `Changed by bamnat (2026): KS X 1001 Hangul, ASCII and common marks only, hinting removed, renamed 'BN Page N' …`.

## 라이선스 조건과 지킨 것

**SIL Open Font License 1.1** (모두): 고친 판도 이 라이선스로만 나가요(5항). 각 파일에 저작권과 라이선스를 함께 둬요(2항: `licenses/<id>.txt`와 파일 안 칸). 예약 이름을 쓰지 않아요(3항). 원저작자 이름으로 고친 판을 홍보하지 않고, 아래 표는 출처를 밝히는 감사의 뜻이에요(4항). 글꼴만 따로 팔지 않아요(1항).

| 파일 | 바꾼 이름 | 원본 글꼴 | 굵기 | 저작권 | 원본 저장소 |
|---|---|---|---|---|---|
| `gowunbatang-700.woff2` | BN Page 1 | Gowun Batang (`ofl/gowunbatang`, GowunBatang-Bold.ttf) | 700 | Copyright 2021 The Gowun Batang Project Authors | [yangheeryu/Gowun-Batang](https://github.com/yangheeryu/Gowun-Batang) |
| `gowundodum-400.woff2` | BN Page 2 | Gowun Dodum (`ofl/gowundodum`, GowunDodum-Regular.ttf) | 400 | Copyright 2021 The Gowun Dodum Project Authors | [yangheeryu/Gowun-Dodum](https://github.com/yangheeryu/Gowun-Dodum) |
| `blackhansans-400.woff2` | BN Page 3 | Black Han Sans (`ofl/blackhansans`, BlackHanSans-Regular.ttf) | 400 | Copyright 2015 The Black Han Sans Project Authors | [googlefonts/blackhansans](https://github.com/googlefonts/blackhansans) |
| `eastseadokdo-400.woff2` | BN Page 4 | East Sea Dokdo (`ofl/eastseadokdo`, EastSeaDokdo-Regular.ttf) | 400 | Copyright (c) YoonDesign Inc. All Rights Reserved. | [googlefonts/eastseadokdo](https://github.com/googlefonts/eastseadokdo) |
| `gaegu-400.woff2` | BN Page 5 | Gaegu (`ofl/gaegu`, Gaegu-Regular.ttf) | 400 | Copyright 2018 The Gaegu Project Authors | [google/fonts](https://github.com/google/fonts/tree/main/ofl/gaegu) |

## bamnat.app 화면 글꼴 (`2dd0e69c/`)

찾기 · 예약 · 문의 화면이 쓰는 글꼴이에요. [Pretendard](https://github.com/orioncactus/pretendard)(SIL Open Font License 1.1, Copyright (c) 2021, Kil Hyung-jin)의 가변 글꼴에서 쓰는 글자와 굵기(400~800)만 남긴 고친 판 둘이에요. 'Pretendard'는 예약 이름이라 `BN Sans`(`bn-sans-a.woff2`)와 `BN Sans Rest`(`bn-sans-b.woff2`)로 이름을 바꿨어요(3항). 라이선스 원문은 `2dd0e69c/licenses/pretendard.txt`, 크기와 sha256은 `2dd0e69c/manifest.json`에 있어요.
